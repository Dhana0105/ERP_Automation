import BasePage from "./base.js";
import {allmasterCustomerLocator as customer} from "../pageobject/allmasterCustomer_page.js";
import data from "../data/allmasters.json"

class AllmasterCustomer extends BasePage {
    constructor(page) {
        super(page);
    }
    async keyboardActions(){
        await this.waitForPageLoad()
        await this.keyboardPress('ArrowDown')
        await this.keyboardPress('Enter')
    }
    async selectScheduleCard(){
        await this.waitAndFill(customer.pol, data.pol)
        await this.keyboardActions()
        await this.waitAndFill(customer.pod, data.pod)
        await this.keyboardActions()
        await this.waitAndClick(customer.viewService) 
        await this.waitAndClick(customer.card)
    }
    async selectAddressCard(){
        await this.waitAndClick(customer.rpSaved)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.npSaved)
        await this.waitAndClick(customer.continuebtn)
    }
    async firstBooking(){
        await this.selectScheduleCard()
        await this.waitAndClick(customer.ownHbl)
        await this.waitAndClick(customer.collect)
        await this.waitAndClick(customer.originPrepaid)
        await this.waitAndClick(customer.freightCollect)
        await this.waitAndClick(customer.destinationCollect)
        await this.waitAndClick(customer.continueBook)
        await this.waitAndClick(customer.nonStack)
        await this.selectValueFromDropdown(customer.packageType, data.ptPallet)
        await this.waitAndFill(customer.length, data.cargo)
        await this.waitAndFill(customer.breadth, data.cargo)
        await this.waitAndFill(customer.weight, data.cargoWeight)
        await this.waitAndFill(customer.packageCount, data.cargopack)
        await this.waitAndFill(customer.commodity, data.cargoCommodity)
        await this.waitAndFill(customer.hsn, data.cargoHsnCode)
        await this.waitAndClick(customer.hazardous)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.bpSaved)
        await this.waitAndFill(customer.shipperName, data.name)
        await this.waitAndClick(customer.amsNo)
        await this.waitAndClick(customer.continuebtn)
        await this.selectAddressCard()
        await this.uploadFile(customer.packingList, data.file)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.confirmBooking)
        await this.waitAndClick(customer.yesBtn)
        await this.refresh()
    }
    async secondBooking(){
        await this.waitAndClick(customer.dashboard)
        await this.selectScheduleCard()
        await this.waitAndClick(customer.directMaster)
        await this.waitAndClick(customer.prepaid)
        await this.waitAndClick(customer.originPrepaid)
        await this.waitAndClick(customer.freightPrepaid)
        await this.waitAndClick(customer.destinationPrepaid)
        await this.waitAndClick(customer.ddcPrepaid)
        await this.waitAndClick(customer.continueBook)
        await this.selectValueFromDropdown(customer.packageType, data.ptBarrels)
        await this.waitAndFill(customer.radius, data.cargoRad)
        await this.waitAndFill(customer.height, data.cargoRad)
        await this.waitAndFill(customer.weight, data.cargoWeight)
        await this.waitAndFill(customer.packageCount, data.cargopack)
        await this.waitAndFill(customer.commodity, data.cargoCommodity)
        await this.waitAndFill(customer.hsn, data.cargoHsnCode)
        await this.waitAndClick(customer.hazardous)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.bpSaved)
        await this.waitAndFill(customer.shipperName, data.name)
        await this.waitAndClick(customer.original)
        await this.waitAndClick(customer.continuebtn)
        await this.uploadFile(customer.packingList, data.file)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.confirmBooking)
        await this.waitAndClick(customer.yesBtn)
        await this.refresh()
    }
    async thirdBooking(){
        await this.waitAndClick(customer.dashboard)
        await this.selectScheduleCard()
        await this.waitAndClick(customer.directMaster)
        await this.waitAndClick(customer.collect)
        await this.waitAndClick(customer.originCollect)
        await this.waitAndClick(customer.freightCollect)
        await this.waitAndClick(customer.destinationCollect)
        await this.waitAndClick(customer.continueBook)
        await this.selectValueFromDropdown(customer.packageType, data.ptBarrels)
        await this.waitAndFill(customer.radius, data.cargoRad)
        await this.waitAndFill(customer.height, data.cargoRad)
        await this.waitAndFill(customer.weight, data.cargoWeight)
        await this.waitAndFill(customer.packageCount, data.cargopack)
        await this.waitAndFill(customer.commodity, data.cargoCommodity)
        await this.waitAndFill(customer.hsn, data.cargoHsnCode)
        await this.waitAndClick(customer.hazardous)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.bpSaved)
        await this.waitAndFill(customer.shipperName, data.name)
        await this.waitAndClick(customer.seawaybill)
        await this.waitAndClick(customer.continuebtn)
        await this.uploadFile(customer.packingList, data.file)
        await this.waitAndClick(customer.continuebtn)
        await this.waitAndClick(customer.confirmBooking)
        await this.waitAndClick(customer.yesBtn)
        await this.captureBookingId()
    }
    async captureBookingId(){
        await this.waitAndClick(customer.shipments)
        await this.waitAndClick(customer.myBookings)
        await this.saveValue(customer.bookingId, 'bookingId')
    }

}
export default AllmasterCustomer