export interface ProductOption {
    code: string;
    label: string;
}

export interface ProductDetail {
    id: string;
    brand: string;
    model: string;
    price: number;
    imgUrl?: string;

    // Atributos visibles en la PDP (ajusta según API real):
    cpu?: string;
    ram?: string;
    os?: string;
    displayResolution?: string;
    battery?: string;
    cameras?: string;
    dimensions?: string;
    weight?: string;

    // Selectores:
    colors: ProductOption[];
    storages: ProductOption[];
}
