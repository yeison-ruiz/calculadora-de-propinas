export type menuItemsType = {
    id: number;
    name: string;
    price: number;
}


export type orderItem = menuItemsType & {
    quantity: number;
}