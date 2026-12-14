import { spawnSync } from 'node:child_process';
import {
	cpSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	symlinkSync,
	writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';

describe('create-component', () => {
	let project: string;

	beforeAll(() => {
		project = mkdtempSync(join(tmpdir(), 'stand-scaffold-'));
		cpSync('src', join(project, 'src'), { recursive: true });
		mkdirSync(join(project, 'scripts'));
		cpSync(
			'scripts/create-component.ts',
			join(project, 'scripts/create-component.ts'),
		);
		cpSync('package.json', join(project, 'package.json'));
		cpSync('.prettierignore', join(project, '.prettierignore'));
		cpSync('tsconfig.json', join(project, 'tsconfig.json'));
		cpSync('jest-setup-after-env.ts', join(project, 'jest-setup-after-env.ts'));
		symlinkSync(
			join(process.cwd(), 'node_modules'),
			join(project, 'node_modules'),
			'dir',
		);
	});

	afterAll(() => {
		rmSync(project, { recursive: true, force: true });
	});

	const run = (input: string) =>
		spawnSync('pnpm', ['run', 'create-component'], {
			cwd: project,
			input: `${input}\n`,
			encoding: 'utf8',
			timeout: 120_000,
		});

	it('requests manual registration before building usable scaffold examples', () => {
		const resolverPath = join(project, 'src/terrazzo/stand.resolver.json');
		const jsPath = join(project, 'src/terrazzo/build/stand.js');
		const cssPath = join(project, 'src/terrazzo/build/stand.css');
		const resolver = readFileSync(resolverPath, 'utf8');
		const originalJs = readFileSync(jsPath, 'utf8');
		const originalCss = readFileSync(cssPath, 'utf8');
		const result = run('scaffold test probe');
		expect(result.error).toBeUndefined();
		expect(result.status).toBe(0);
		expect(readFileSync(resolverPath, 'utf8')).toBe(resolver);
		expect(readFileSync(jsPath, 'utf8')).toBe(originalJs);
		expect(readFileSync(cssPath, 'utf8')).toBe(originalCss);
		expect(result.stdout).toContain(
			'{ "$ref": "./tokens/local/component/scaffoldTestProbe.json" }',
		);
		expect(result.stdout).toContain('pnpm run build-terrazzo');
		expect(
			readFileSync(
				join(
					project,
					'src/terrazzo/tokens/local/component/scaffoldTestProbe.json',
				),
				'utf8',
			),
		).toContain('"scaffoldTestProbe"');

		const reference =
			'{ "$ref": "./tokens/local/component/templateComponent.json" }';
		expect(resolver).toContain(reference);
		writeFileSync(
			resolverPath,
			resolver.replace(
				reference,
				`${reference},\n\t\t\t\t{ "$ref": "./tokens/local/component/scaffoldTestProbe.json" }`,
			),
		);
		const build = spawnSync('pnpm', ['run', 'build-terrazzo'], {
			cwd: project,
			encoding: 'utf8',
			timeout: 120_000,
		});
		expect(build.error).toBeUndefined();
		expect(build.status).toBe(0);
		const generatedJs = readFileSync(jsPath, 'utf8');
		const generatedCss = readFileSync(cssPath, 'utf8');
		expect(generatedJs).toContain('scaffoldTestProbe:');
		expect(generatedCss).toContain(
			'--stand-component-scaffold-test-probe-color-background',
		);
		expect(generatedCss).toContain(
			'--stand-component-scaffold-test-probe-color-text',
		);

		const sandbox = readFileSync(
			join(project, 'src/components/ScaffoldTestProbe/sandbox.ts'),
			'utf8',
		);
		const example = sandbox.match(
			/export const componentTsx = \/\* javascript \*\/ `([\s\S]*?)`;/,
		)?.[1];
		expect(example).toBeDefined();
		const compiled = ts.transpileModule(example ?? '', {
			fileName: 'example.tsx',
			compilerOptions: { jsx: ts.JsxEmit.ReactJSX },
			reportDiagnostics: true,
		});
		expect(compiled.diagnostics).toHaveLength(0);
		expect(result.stdout).toContain('component.scaffoldTestProbe');
		const typecheck = spawnSync(
			'pnpm',
			['exec', 'tsc', '--noEmit', '--emitDeclarationOnly', 'false'],
			{ cwd: project, encoding: 'utf8', timeout: 120_000 },
		);
		expect(typecheck.error).toBeUndefined();
		expect(typecheck.stdout + typecheck.stderr).toBe('');
		expect(typecheck.status).toBe(0);
	}, 150_000);

	it('refuses existing component names without changing the resolver or tokens', () => {
		const resolverPath = join(project, 'src/terrazzo/stand.resolver.json');
		const tokenPath = join(
			project,
			'src/terrazzo/tokens/local/component/scaffoldTestProbe.json',
		);
		const resolver = readFileSync(resolverPath, 'utf8');
		const token = readFileSync(tokenPath, 'utf8');
		const result = run('scaffold test probe');
		expect(result.status).not.toBe(0);
		expect(result.stderr).toContain('already exist');
		expect(readFileSync(resolverPath, 'utf8')).toBe(resolver);
		expect(readFileSync(tokenPath, 'utf8')).toBe(token);
	}, 30_000);

	it('rejects invalid names and existing token files', () => {
		const invalid = run('  ');
		expect(invalid.status).not.toBe(0);
		expect(invalid.stderr).toContain('Enter a component name');

		const duplicateToken = run('autocomplete');
		expect(duplicateToken.status).not.toBe(0);
		expect(duplicateToken.stderr).toContain('already exist');
	}, 30_000);
});
