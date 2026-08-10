const Cart = require("./Cart");
const Dashboard = require("./Dashboard");
const ShippingDetails = require("./ShippingDetails");
const Login = require("./Login");
const Summary = require("./Summary");

class POManager {
    constructor(page) {
        this.page = page;
        this.cart = new Cart(page);
        this.dashboard = new Dashboard(page);
        this.login = new Login(page);
        this.shippingDetails = new ShippingDetails(page);
        this.summary = new Summary(page);
    }

    getLogin() {
        return this.login;
    }

    getDashboard() {
        return this.dashboard;
    }

    getCart() {
        return this.cart;
    }

    getShippingDetails() {
        return this.shippingDetails;
    }

    getSummary() {
        return this.summary;
    }
}

module.exports = POManager;