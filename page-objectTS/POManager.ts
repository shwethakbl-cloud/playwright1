// const Cart = require("./Cart");
// const Dashboard = require("./Dashboard");
// const ShippingDetails = require("./ShippingDetails");
// const Login = require("./Login");
// const Summary = require("./Summary");

import { Locator, Page } from "@playwright/test"; 
import { Cart } from "./Cart.ts";
import { Dashboard } from "./Dashboard.ts";
import { Login } from "./Login.ts";
import { ShippingDetails } from "./ShippingDetails.ts";
import { Summary } from "./Summary.ts";


export class POManager {
    page: Page
    cart: Cart
    dashboard: Dashboard
    login: Login
    shippingDetails: ShippingDetails
    summary: Summary
    constructor(page : Page) {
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

//module.exports = POManager;