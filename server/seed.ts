import { db } from "./db";
import { overageRecords } from "@shared/schema";
import { subDays } from "date-fns";

async function seed() {
  console.log("Seeding database with sample overage records...");

  const mockData = [
    {
      county: "Maricopa, AZ",
      caseNumber: "CV2024-091822",
      originalOwner: "Jonathan & Sarah Miller",
      propertyAddress: "7281 W Cactus Wren Dr, Glendale, AZ 85303",
      saleDate: new Date(subDays(new Date(), 2)).toISOString().split("T")[0],
      saleAmount: "425000.00",
      openingBid: "310000.00",
      estimatedOverage: "115000.00",
      status: "New",
      probability: "High",
    },
    {
      county: "Harris, TX",
      caseNumber: "2024-11293",
      originalOwner: "Estates of Robert V. Vance",
      propertyAddress: "12902 High Star Dr, Houston, TX 77072",
      saleDate: new Date(subDays(new Date(), 5)).toISOString().split("T")[0],
      saleAmount: "280000.00",
      openingBid: "195000.00",
      estimatedOverage: "85000.00",
      status: "New",
      probability: "Medium",
    },
    {
      county: "Miami-Dade, FL",
      caseNumber: "2023-028192-CA",
      originalOwner: "Elena Rodriguez",
      propertyAddress: "8820 SW 132nd Ct, Miami, FL 33186",
      saleDate: new Date(subDays(new Date(), 12)).toISOString().split("T")[0],
      saleAmount: "650000.00",
      openingBid: "410000.00",
      estimatedOverage: "240000.00",
      status: "Processing",
      probability: "High",
    },
    {
      county: "Cook, IL",
      caseNumber: "24-CH-01928",
      originalOwner: "Midwest Holdings LLC",
      propertyAddress: "5521 S Hyde Park Blvd, Chicago, IL 60637",
      saleDate: new Date(subDays(new Date(), 1)).toISOString().split("T")[0],
      saleAmount: "890000.00",
      openingBid: "850000.00",
      estimatedOverage: "40000.00",
      status: "New",
      probability: "Low",
    },
    {
      county: "Maricopa, AZ",
      caseNumber: "CV2024-092111",
      originalOwner: "Thomas K. Anderson",
      propertyAddress: "1522 E Southern Ave, Tempe, AZ 85282",
      saleDate: new Date(subDays(new Date(), 15)).toISOString().split("T")[0],
      saleAmount: "355000.00",
      openingBid: "290000.00",
      estimatedOverage: "65000.00",
      status: "Processing",
      probability: "Medium",
    },
    {
      county: "Los Angeles, CA",
      caseNumber: "24STCV09123",
      originalOwner: "Beverly Hills Trust",
      propertyAddress: "1421 N Sierra Bonita Ave, Los Angeles, CA 90046",
      saleDate: new Date(subDays(new Date(), 3)).toISOString().split("T")[0],
      saleAmount: "1850000.00",
      openingBid: "1200000.00",
      estimatedOverage: "650000.00",
      status: "New",
      probability: "High",
    },
    {
      county: "Clark, NV",
      caseNumber: "A-24-889122-C",
      originalOwner: "Silver State Investments",
      propertyAddress: "8200 W Charleston Blvd, Las Vegas, NV 89117",
      saleDate: new Date(subDays(new Date(), 20)).toISOString().split("T")[0],
      saleAmount: "420000.00",
      openingBid: "415000.00",
      estimatedOverage: "5000.00",
      status: "Uncollectible",
      probability: "Low",
    },
    {
      county: "Harris, TX",
      caseNumber: "2024-22918",
      originalOwner: "Maria Gonzales",
      propertyAddress: "4502 Rusk St, Houston, TX 77023",
      saleDate: new Date(subDays(new Date(), 4)).toISOString().split("T")[0],
      saleAmount: "310000.00",
      openingBid: "210000.00",
      estimatedOverage: "100000.00",
      status: "New",
      probability: "High",
    },
    {
      county: "Wayne, MI",
      caseNumber: "23-011928-CH",
      originalOwner: "Detroit Revitalization Grp",
      propertyAddress: "1200 Woodward Ave, Detroit, MI 48226",
      saleDate: new Date(subDays(new Date(), 8)).toISOString().split("T")[0],
      saleAmount: "150000.00",
      openingBid: "125000.00",
      estimatedOverage: "25000.00",
      status: "New",
      probability: "Low",
    },
    {
      county: "Fulton, GA",
      caseNumber: "2024CV391822",
      originalOwner: "James & Emily Carter",
      propertyAddress: "890 Peachtree St NE, Atlanta, GA 30309",
      saleDate: new Date(subDays(new Date(), 6)).toISOString().split("T")[0],
      saleAmount: "550000.00",
      openingBid: "380000.00",
      estimatedOverage: "170000.00",
      status: "New",
      probability: "High",
    },
  ];

  try {
    // Check if data already exists
    const existingRecords = await db.select().from(overageRecords).limit(1);
    if (existingRecords.length > 0) {
      console.log("Database already contains records. Skipping seed.");
      return;
    }

    await db.insert(overageRecords).values(mockData);
    console.log(`✓ Successfully seeded ${mockData.length} overage records`);
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("Seed complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
