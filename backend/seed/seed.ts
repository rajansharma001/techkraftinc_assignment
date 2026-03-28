import { dbConnect } from "../config/dbConnect";
import { Property } from "../model/property.model";
import dotenv from "dotenv";

dotenv.config();
dbConnect();
const properties = [
  {
    title: "Modern Apartment in City Center",
    address: "Kathmandu, Thamel",
    price: 120000,
  },
  {
    title: "Luxury Villa with Garden",
    address: "Pokhara, Lakeside",
    price: 350000,
  },
  {
    title: "Cozy Studio Room",
    address: "Lalitpur, Jawalakhel",
    price: 45000,
  },
  {
    title: "Family House with Parking",
    address: "Bhaktapur, Suryabinayak",
    price: 180000,
  },
  {
    title: "Budget Room for Rent",
    address: "Kathmandu, Baneshwor",
    price: 25000,
  },
  {
    title: "Commercial Space for Office",
    address: "Kathmandu, New Road",
    price: 220000,
  },
  {
    title: "Peaceful Cottage",
    address: "Dhulikhel, Kavre",
    price: 90000,
  },
  {
    title: "2BHK Flat with Balcony",
    address: "Butwal, Rupandehi",
    price: 70000,
  },
  {
    title: "Luxury Penthouse",
    address: "Kathmandu, Boudha",
    price: 500000,
  },
  {
    title: "Small House for Family",
    address: "Chitwan, Bharatpur",
    price: 85000,
  },
];

const seed = async () => {
  try {
    await Property.deleteMany();
    await Property.insertMany(properties);

    console.log("Seed Successful");
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error);
    process.exit(1);
  }
};

seed();
