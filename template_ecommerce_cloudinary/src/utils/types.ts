export type CategoryStatus = "active" | "inactive";
export interface Category {
    id: string;
    name: string;
    description: string;
    status: CategoryStatus;
}

export type ProductStatus = "active" | "inactive";

export interface Product {
    id: string;
    code: string;
    name: string;
    category: string;
    price: number;
    image: string;
    status: ProductStatus;
}

