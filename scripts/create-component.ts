import fs from 'node:fs';
import readline from 'node:readline';

type NameSet = {
	kebabCase: string;
	pascalCase: string;
	camelCase: string;
};

const SRC_COMPONENTS_PATH = './src/components';
const TOKENS_PATH = './src/terrazzo/tokens/local/component';
const RESOLVER_PATH = './src/terrazzo/stand.resolver.json';
const SRC_COMPONENT_TEMPLATE_PATH = './src/templates/component';
const TOKEN_TEMPATE_PATH = './src/templates/design-tokens';

const componentFolder = (pascalCasedName: string) =>
	`${SRC_COMPONENTS_PATH}/${pascalCasedName}`;

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
});
const getInput = (promptText: string): Promise<string> => {
	return new Promise((resolve) => {
		rl.question(promptText, (answer) => {
			rl.close();
			resolve(answer);
		});
	});
};

// component name casing helpers
const patternToReplaceWithDash = /[^\d\w]+/g;
const tokeniseString = (rawInput: string) =>
	rawInput
		.toLowerCase()
		.replaceAll(patternToReplaceWithDash, '-')
		.split('-')
		.filter((t) => t.length > 0);

const capitalise = (input: string): string =>
	`${(input[0] ?? 'a').toUpperCase()}${input.substring(1)}`;

const decapitalise = (input: string): string =>
	`${(input[0] ?? 'a').toLowerCase()}${input.substring(1)}`;

const toKebabCase = (rawInput: string): string => {
	return tokeniseString(rawInput).join('-');
};
const toPascalCase = (rawInput: string): string => {
	return tokeniseString(rawInput).map(capitalise).join('');
};
const toCamelCase = (rawInput: string): string => {
	return decapitalise(toPascalCase(rawInput));
};

// file system helpers
const getDirContents = (path: fs.PathLike): Promise<string[]> => {
	return new Promise((resolve, reject) => {
		fs.readdir(path, (err, files) => {
			if (err) {
				reject(err);
			} else {
				resolve(files);
			}
		});
	});
};
const createFolder = (path: fs.PathLike): Promise<void> => {
	return new Promise((resolve, reject) => {
		fs.mkdir(path, (err) => {
			if (err) {
				reject(err);
			} else {
				resolve();
			}
		});
	});
};
const readFile = (path: fs.PathLike): Promise<string> => {
	return new Promise((resolve, reject) => {
		fs.readFile(path, (err, data) => {
			if (err) {
				reject(err);
			} else {
				resolve(data.toString());
			}
		});
	});
};
const writeFile = async (
	path: fs.PathLike,
	contents: string,
	options?: fs.WriteFileOptions,
): Promise<void> => {
	return new Promise((resolve, reject) => {
		fs.writeFile(path, contents, options ?? { encoding: 'utf8' }, (err) => {
			if (err) {
				reject(err);
			} else {
				resolve();
			}
		});
	});
};

const printPublishChecklist = (names: NameSet): void => {
	console.log(
		`Component ${names.pascalCase} is ready for the following publish steps:`,
	);
	console.log(
		' - Complete the component implementation, including interaction behavior and accessibility states',
	);
	console.log(
		' - Use a matching React Aria Components primitive when this component represents a valid React Aria pattern',
	);
	console.log(
		` - Define component tokens in ${TOKENS_PATH}/${names.camelCase}.json; keep these local for Shareable or unverified components`,
	);
	console.log(
		` - Add { "$ref": "./tokens/local/component/${names.camelCase}.json" } to sets.component.sources in ${RESOLVER_PATH}`,
	);
	console.log(
		' - Run pnpm run build-terrazzo after updating the resolver; generated components cannot type-check until tokens are built',
	);
	console.log(
		' - Build UI with semantic tokens; component tokens should reference semantic tokens, not base tokens or hard-coded design values',
	);
	console.log(
		' - If no semantic token fits the need, coordinate with the design systems team about adding one',
	);
	console.log(
		' - Coordinate changes to Tokens Studio (https://tokens.studio/)-managed base/base.json, semantic/semantic.json, and component/component.json with the design systems team; do not edit them directly',
	);
	console.log(
		' - When a Tools Design System component is verified, the design systems team moves its tokens to Tokens Studio (https://tokens.studio/) and removes its local component token file',
	);
	console.log(
		' - Confirm the generated CSS and TypeScript token outputs are correct after running Terrazzo',
	);
	console.log(
		` - Review src/${names.pascalCase}.ts and add it to package.json exports and typesVersions`,
	);
	console.log(
		` - Verify component.${names.camelCase} is available from the root token export`,
	);
	console.log(' - Add component documentation, stories, and sandbox examples');
	console.log(
		' - Follow CONTRIBUTING.md#choosing-a-collection: confirm the story collection and MDX MetaTable status; use the shareable collection and flag for discussion if unsure',
	);
	console.log(
		' - Add a changeset with `pnpm changeset` to generate the changelog entry',
	);
	console.log(' - Run `pnpm build`, `pnpm tsc`, `pnpm lint`, and `pnpm test`');
};

const getComponentTemplateFileNameMap = async (names: NameSet) => {
	const templateFileNames = await getDirContents(SRC_COMPONENT_TEMPLATE_PATH);
	const map: Record<string, string> = {};
	templateFileNames.forEach(
		(fileName) =>
			(map[fileName] =
				fileName === 'TemplateComponent.entry.ts.template'
					? `${names.pascalCase}.ts`
					: fileName.replace(/TemplateComponent/g, names.pascalCase)),
	);
	return map;
};

const replaceName = (fileContents: string, names: NameSet): string => {
	fileContents = fileContents.replaceAll(
		/TemplateComponent/g,
		names.pascalCase,
	);
	fileContents = fileContents.replaceAll(/templateComponent/g, names.camelCase);
	fileContents = fileContents.replaceAll(
		/template-component/g,
		names.kebabCase,
	);

	return fileContents;
};

const run = async () => {
	const input = await getInput('What is your new component called? ');
	if (!/^[a-zA-Z][a-zA-Z0-9]*(?:[ -]+[a-zA-Z0-9]+)*$/.test(input.trim())) {
		throw new Error(
			'Enter a component name using letters, numbers, and spaces.',
		);
	}
	const names = {
		kebabCase: toKebabCase(input),
		pascalCase: toPascalCase(input),
		camelCase: toCamelCase(input),
	};

	const tokenFilePath = `${TOKENS_PATH}/${names.camelCase}.json`;
	const entryPath = `./src/${names.pascalCase}.ts`;
	const existingFolders = await getDirContents(SRC_COMPONENTS_PATH);
	if (
		existingFolders.some(
			(folder) => folder.toLowerCase() === names.pascalCase.toLowerCase(),
		) ||
		fs.existsSync(entryPath) ||
		fs.existsSync(tokenFilePath)
	) {
		throw new Error(
			`Component or token files already exist for ${names.pascalCase}.`,
		);
	}

	console.log(
		`ok! creating the scaffolding for ${names.kebabCase} (${names.pascalCase})...`,
	);

	await createFolder(componentFolder(names.pascalCase));

	const fileMap = await getComponentTemplateFileNameMap(names);

	await Promise.all(
		Object.entries(fileMap).map(
			async ([templateFileName, destinationFileName]) => {
				const srcComponentTemplateContents = await readFile(
					`${SRC_COMPONENT_TEMPLATE_PATH}/${templateFileName}`,
				);
				const contents = replaceName(srcComponentTemplateContents, names);
				const destinationPath =
					templateFileName === 'TemplateComponent.entry.ts.template'
						? `./src/${destinationFileName}`
						: `${componentFolder(names.pascalCase)}/${destinationFileName}`;
				await writeFile(destinationPath, contents, { flag: 'wx' });
				console.log('wrote:', destinationPath);
			},
		),
	);

	const tokenTemplateContents = await readFile(
		`${TOKEN_TEMPATE_PATH}/templateComponent.json`,
	);
	const tokenContents = replaceName(tokenTemplateContents, names);
	await writeFile(tokenFilePath, tokenContents, { flag: 'wx' });
	console.log('wrote:', tokenFilePath);

	printPublishChecklist(names);
};

void run().catch((error: unknown) => {
	console.error(error);
	process.exitCode = 1;
});
