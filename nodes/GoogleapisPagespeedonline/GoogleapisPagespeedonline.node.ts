import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { pagespeedapiDescription } from './resources/pagespeedapi';

export class GoogleapisPagespeedonline implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Pagespeedonline',
		name: 'N8nDevGoogleapisPagespeedonline',
		icon: { light: 'file:./googleapis-pagespeedonline.png', dark: 'file:./googleapis-pagespeedonline.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'PageSpeed Insights API analyzes website performance and provides optimization suggestions.',
		defaults: { name: 'Googleapis Pagespeedonline' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisPagespeedonlineApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Pagespeedapi",
					"value": "Pagespeedapi",
					"description": ""
				}
			],
			"default": ""
		},
		...pagespeedapiDescription
		],
	};
}
