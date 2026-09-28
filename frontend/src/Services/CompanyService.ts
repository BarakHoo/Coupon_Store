import axios from "axios";
import API_BASE from "../config";
import Coupon from "../Models/Coupon";
import Category from "../Models/Category";
import Company from "../Models/Company";

class CompanyService{

    public async getCoupons(){
        const couponsResponse = await axios.get<Coupon[]>(`${API_BASE}/company/getcoupons`);
        return couponsResponse.data;
    }

    public async getCouponsByCategory(category: Category) {
        const couponsResponse = await axios.get<Coupon[]>(`${API_BASE}/company/getcouponsbycategory?category=${category}`);
        return couponsResponse.data;
    }


    public async getCouponsByMaxPrice(price: number) {
        const couponsResponse = await axios.get<Coupon[]>(`${API_BASE}/company/getcouponsbyprice?price=${price}`);
        return couponsResponse.data;
    }

    public async getCouponsByCategoryAndMaxPrice(price:number, category:Category){
        const couponsResponse = await axios.get<Coupon[]>(`${API_BASE}/company/getcouponsbycategoryandmaxprice?price=${price}&category=${category}`)
        return couponsResponse.data
    }


    public async getCompanyDetails(){
        const response = await axios.get<Company>(`${API_BASE}/company/companydetails`)
        return response.data;
    }

    public async addCoupon(coupon:Coupon){
        const response = await axios.post<Coupon>(`${API_BASE}/company/addcoupon`, coupon);
        return response.data;
    }

    public async updateCoupon(coupon:Coupon){
        const response = await axios.put<Coupon>(`${API_BASE}/company/updatecoupon`, coupon);
        return response.data;
    }

    public async deleteCoupon(id:number){
        const response = await axios.delete<string>(`${API_BASE}/company/deletecoupon/` + id);
        return response.data;
    }

}
const companyService = new CompanyService();
export default companyService;