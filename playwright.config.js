export const testDir = "tests"
export const timeout = 180000
export const retries = 0
export const reporter = [
	['html',{open:'on-failure'}],
]

export const projects = [
	{
		name: `Chrome`,
		use: {
			browserName: `chromium`,
			channel: `chrome`,
			headless: false,
			screenshot: `only-on-failure`,
			video: `retain-on-failure`,
			trace: `retain-on-failure`,
            viewport:{width: 1265, height: 585},
		}
	 },
]