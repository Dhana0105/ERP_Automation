import { expect } from '@playwright/test'
import { commonLocators as C } from '../pageobject/common_page.js'
import { mblLocators as M } from '../pageobject/mbl_page.js'
import fs from 'node:fs'
import path from 'node:path'

const runDataFile = path.join(process.cwd(), 'data', 'runData.json')

class BasePage {
	constructor(page) {
		this.page = page
	}
	async open(url) {
		return await this.page.goto(url)
	}
	async title() {
		return await this.page.title()
	}
	async refresh() {
		return await this.page.reload()
	}
	async pause() {
		return await this.page.pause()
	}
	async url() {
		return await this.page.url()
	}
	async waitForPageLoad() {
		return await this.page.waitForLoadState('domcontentloaded')
	}
	async waitAndClear(selector) {
		return await this.page.locator(selector).nth(0).clear()
	}
	async waitAndClick(selector) {
		return await this.page.locator(selector).nth(0).click()
	}
	async Click_getByText(selector) {
		return await this.page.getByText(selector).click()
	}
	async waitAndHardClick(selector) {
		return await this.page.click(selector, { force: true })
	}
	async waitAndFill(selector, text) {
		return await this.page.fill(selector, text)
	}
	async keyPress(selector, key) {
		return await this.page.press(selector, key)
	}
	async keyboardPress(key) {
		return await this.page.keyboard.press(key)
	}
	async takeScreenShot() {
		return expect(await this.page.screenshot()).toMatchSnapshot(
			'MyScreenShot.png'
		)
	}
	async verifyElementText(selector, text) {
		const textValue = await this.page.textContent(selector)
		return expect(textValue.trim()).toBe(text)
	}
	async verifyElementContainsText(selector, text1, text2) {
		const locatorText = await this.page.locator(selector)
		await expect(locatorText).toContainText(text1)
		return await expect(locatorText).toContainText(text2)
	}
	async verifyJSElementValue(selector, text) {
		const textValue = await this.page.locator(selector, element => element.value)
		return expect(textValue.trim()).toBe(text)
	}
	async selectValueFromDropdown(selector, text) {
		const dropdown = await this.page.locator(selector)
		return await dropdown.selectOption({ label: text }) // value means value || label means visible text || index means index
	}
	async verifyElementAttribute(selector, attribute, value) {
		const textValue = await this.page.getAttribute(selector, attribute)
		return expect(textValue.trim()).toBe(value)
	}
	async getFirstElementFromTheList(selector) {
		const rows = await this.page.locator(selector)
		const count = await rows.count()
		for (let i = 0; i < count; ++i) {
			const firstItem = await rows.nth(0).textContent()
			return firstItem
		}
	}
	async getLastElementFromTheList(selector) {
		const rows = await this.page.locator(selector)
		const count = await rows.count()
		for (let i = 0; i < count; ++i) {
			const lastItem = await rows.nth(5).textContent()
			return lastItem
		}
	}
	async clickAllElements(selector) {
		const rows = await this.page.locator(selector)
		const count = 2
		for (let i = 0; i < count; ++i) {
			await rows.nth(i).click()
		}
	}
	async clickAllLinksInNewTabs(selector) {
		const rows = this.page.locator(selector)
		const count = rows.count()
		for (i in range(count)) {
			await rows.nth(i).click((modifiers = ['Control', 'Shift']))
		}
	}
	async isElementVisible(selector, errorMessage) {
		try {
			await expect(this.page.locator(selector)).toBeVisible({ timeout: 3000 })
		} catch (error) {
			throw new Error(`${errorMessage}`)
		}
	}
	async isElementNotVisible(selector) {
		const element = this.page.locator(selector)
		return expect(element).toBeHidden
	}
	async isElementEnabled(selector, errorMessage) {
		const element = this.page.locator(selector)
		try {
			const isEnabled = await element.isEnabled()
			expect(isEnabled).toBeTruthy()
		} catch (error) {
			throw new Error(`${errorMessage}`)
		}
	}
	async isElementChecked(selector, errorMessage) {
		const element = this.page.locator(selector)
		try {
			const isChecked = await element.isChecked()
			expect(isChecked).toBeTruthy()
		} catch (error) {
			throw new Error(`${errorMessage}`)
		}
	}
	async validatePerField(selector, cases) {
		for (const testcase of cases) {
			await this.page.fill(selector, testcase.input)
			await this.page.keyboard.press('Tab')
			if (testcase.message !== "") {
				await expect(this.page.locator(testcase.message)).toBeVisible()
			}
			else {
				await expect(this.page.locator(selector)).toHaveValue(testcase.input)
			}
		}
	}
	async multiWindowTermsAndCondition(selector, txt, value) {
		const [newPage] = await Promise.all([
			this.page.waitForEvent('popup'),
			this.page.click(selector)
		])
		await newPage.waitForLoadState()
		expect(txt).toContain(value)
		await newPage.close()
	}
	async validateInputFiles(selector, document) {
		for (const doc of document) {
			await this.page.locator(selector).setInputFiles(doc.path)
			await expect(this.page.locator(doc.validation)).toBeVisible()
		}
	}
	async uploadFile(selector, document) {
		await this.page.waitForTimeout(2000)
		await this.page.locator(selector).setInputFiles(document)
	}
	async rowSelectOption(row, dropdown, optionName) {
		await this.rowClick(row, dropdown)
		await this.waitAndClick(C.option(optionName))
	}
	async rowClick(row, selector, index = 0) {
		return await row.locator(selector).nth(index).click()
	}
	async rowFill(row, selector, text, index = 0) {
		return await row.locator(selector).nth(index).fill(text)
	}
	async pickCostHeading(heading = 'Ocean Freight') {
		await this.page.locator(C.costHeadingEmpty).first().click()
		await this.waitAndFill(C.costHeadingSearch, heading)
		await this.waitAndClick(C.costHeadingOption(heading))
	}
	async selectOption(dropdown, optionName) {
		await this.waitAndClick(dropdown)
		await this.waitAndClick(C.option(optionName))
		await expect(this.page.getByRole('listbox')).toBeHidden()
	}
	async addCharges(addBtnLocator, charges, rowsLocator, defaultGst) {
		for (const [i, charge] of charges.entries()) {
			await this.waitAndClick(addBtnLocator)
			const row = this.page.locator(rowsLocator).nth(i)
			await row.locator('td').nth(0).getByRole('combobox').click()
			await this.waitAndFill(C.costHeadingSearch, charge.heading)
			await this.waitAndClick(C.costHeadingOption(charge.heading))
			if (charge.unit) {
				await row.locator('td').nth(2).locator('button[role="combobox"]').click()
				await this.page.getByRole('option', { name: charge.unit, exact: true }).click()
			}
			if (charge.currency) {
				await row.locator('td').nth(4).locator('button[role="combobox"]').click()
				await this.page.getByRole('option', { name: charge.currency, exact: true }).click()
			}
			if (charge.exchangeRate) {
				await row.locator('td').nth(5).getByRole('spinbutton').fill(String(charge.exchangeRate))
			}
			await row.locator('td').nth(6).getByRole('spinbutton').fill(String(charge.amount))
			await row.locator('td').nth(8).locator('button[role="combobox"]').click()
			await this.page.getByRole('option', { name: charge.taxMode || defaultGst, exact: true }).click()
			if (charge['pp/cc']) {
				await row.locator('td').nth(16).locator('button[role="combobox"]').click()
				await this.page.getByRole('option', { name: charge['pp/cc'], exact: true }).click()
			}
		}
	}
	async pickDate(d) {
		await this.waitAndClick(C.pickDateFirstBtn)
		for (let i = 0; i < d.nextMonth; i++) {
			await this.waitAndClick(C.nextMonthBtn)
		}
		await this.waitAndClick(C.dateCell(d.day))
	}
	async readNumber(selector, pattern) {
		await this.isElementVisible(selector, M.mblErrorMessage)
		const text = await this.page.locator(selector).first().textContent()
		const match = text.match(pattern)
		if (!match) throw new Error(`Could not parse number from toast text: ${text}`)
		return match[0]
	}
	async handleSessionConflict(selector, selector1) {
		const popup = await this.page.locator(selector)
		const yesButton = await this.page.locator(selector1)
		if (popup.isVisible({ timeout: 3000 }).catch(() => false)) {
			console.log("session conflict detected")
			await yesButton.click()
		}
		else {
			console.log("No session conflict")
		}
	}
	async userAlreadyLoggedIn(popupSelector, yesButtonSelector) {
		const popup = this.page.locator(popupSelector)
		const appeared = await popup
			.waitFor({ state: 'visible', timeout: 5000 })
			.then(() => true)
			.catch(() => false)

		if (appeared) {
			await this.page.locator(yesButtonSelector).click()
			await popup.waitFor({ state: 'hidden' })      // popup closes after Yes
		} else {
			console.log('Pop-up did not appear')
		}
	}
	async verifyElements(locator, expected, section) {
		for (const [tag, values] of Object.entries(expected[section])) {
			for (const [value, count] of Object.entries(values)) {
				const element = this.page.locator(locator[tag](value))
				const message = `${section}: ${tag} "${value}"`
				if (count) await expect.soft(element, message).toHaveCount(count)
				else await expect.soft(element.first(), message).toBeVisible()
			}
		}
	}
	async getTextFrom(selector) {
		const element = this.page.locator(selector).first()
		await element.waitFor({ state: 'visible' })
		return (await element.textContent()).trim()
	}
	// reads the schedule ID from the page and saves it, so other spec files can use it
	async saveValue(selector, key) {
		const value = await this.getTextFrom(selector)
		const saved = fs.existsSync(runDataFile) ? JSON.parse(fs.readFileSync(runDataFile, 'utf8')) : {}
		saved[key] = value
		fs.mkdirSync(path.dirname(runDataFile), { recursive: true })
		fs.writeFileSync(runDataFile, JSON.stringify(saved, null, 2))
		return value
	}
	readValue(key) {
		const saved = fs.existsSync(runDataFile) ? JSON.parse(fs.readFileSync(runDataFile, 'utf8')) : {}
		if (!saved[key]) throw new Error(`"${key}" is not saved yet. Run the spec that captures it first (TC02_Allmasters).`)
		return saved[key]
	}
}
export default BasePage