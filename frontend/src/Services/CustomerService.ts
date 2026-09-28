import Customer from "../Models/Customer";
import axios from "axios";
import API_BASE from "../config";
import Coupon from "../Models/Coupon";
import Category from "../Models/Category";

class CustomerService {

    public async getCustomerCoupons() {
        const response = await axios.get<Coupon[]>(`${API_BASE}/customer/getcustomercoupons`)
        return response.data;
    }

    public async getCustomerCouponsByCategory(category: Category) {
        const response = await axios.get<Coupon[]>(`${API_BASE}/customer/getcustomercouponsbycategory?category=${category}`);
        return response.data;
    }

    public async getCustomerCouponsByPrice(price: number) {
        const response = await axios.get<Coupon[]>(`${API_BASE}/customer/getcustomercouponsbyprice?price=${price}`);
        return response.data;
    }

    public async getCustomerCouponsByCategoryAndMaxPrice(price: number, category: Category) {
        const couponsResponse = await axios.get<Coupon[]>(`${API_BASE}/customer/getcouponsbycategoryandmaxprice?price=${price}&category=${category}`);
        return couponsResponse.data;
    }


    public async getCustomerDetails() {
        const response = await axios.get<Customer>(`${API_BASE}/customer/getcustomerdetails`)
        return response.data;
    }

    public async purchaseCoupon(coupon:Coupon){
        const response = await axios.post<Coupon>(`${API_BASE}/customer/purchasecoupon`, coupon)
        return response.data;
    }

}

const customerService = new CustomerService();
export default customerService;