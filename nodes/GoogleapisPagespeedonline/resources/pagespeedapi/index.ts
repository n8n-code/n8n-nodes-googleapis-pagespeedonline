import type { INodeProperties } from 'n8n-workflow';

export const pagespeedapiDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					]
				}
			},
			"options": [
				{
					"name": "Pagespeedonline Pagespeedapi Runpagespeed",
					"value": "Pagespeedonline Pagespeedapi Runpagespeed",
					"action": "Pagespeedonline Pagespeedapi Runpagespeed",
					"description": "Runs PageSpeed analysis on the page at the specified URL, and returns PageSpeed scores, a list of suggestions to make that page faster, and other information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pagespeedonline/v5/runPagespeed"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /pagespeedonline/v5/runPagespeed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "Required. The URL to fetch and analyze",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "Captcha Token",
			"name": "captchaToken",
			"description": "The captcha token passed when filling out a captcha.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "captchaToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "A Lighthouse category to run; if none are given, only Performance category will be run",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "The locale used to localize formatted results",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "Strategy",
			"name": "strategy",
			"description": "The analysis strategy (desktop or mobile) to use, and desktop is the default",
			"default": "STRATEGY_UNSPECIFIED",
			"type": "options",
			"options": [
				{
					"name": "STRATEGY UNSPECIFIED",
					"value": "STRATEGY_UNSPECIFIED"
				},
				{
					"name": "DESKTOP",
					"value": "DESKTOP"
				},
				{
					"name": "MOBILE",
					"value": "MOBILE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "strategy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "Utm Campaign",
			"name": "utm_campaign",
			"description": "Campaign name for analytics.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "utm_campaign",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
		{
			"displayName": "Utm Source",
			"name": "utm_source",
			"description": "Campaign source for analytics.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "utm_source",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pagespeedapi"
					],
					"operation": [
						"Pagespeedonline Pagespeedapi Runpagespeed"
					]
				}
			}
		},
];
