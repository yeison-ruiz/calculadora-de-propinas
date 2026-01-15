import type { orderItem, menuItemsType } from "../types";
import { useState } from "react";






  export const useOrder = () => {

    const [order, setOrder ] = useState<orderItem[]>([])





    function addItemToOrder(item : menuItemsType){

      const itemExist= order.find(orderItem => orderItem.id === item.id)


    
       

      if (itemExist) {

        const updatedOrder = order.map(orderItem => orderItem.id === item.id ? {...orderItem, quantity: orderItem.quantity +1} : orderItem)

       

        setOrder (updatedOrder)

      }else{

          const newItem = {...item, quantity: 1}

   setOrder([...order, newItem])

      }



    }




    const removeItem = (id : menuItemsType['id']) => {

      const removeItem = order.filter(item => item.id !== id)

     setOrder(removeItem)


    }

return{
    addItemToOrder,
    order,
   removeItem
}



  }