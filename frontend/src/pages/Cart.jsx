import React, { useContext, useEffect, useState } from 'react'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'

function Cart() {
    const {products, currency, cartItem, updateQuantity} = useContext(shopDataContext)
    const [cartData, setCartData] = useState([])
    const navigate = useNavigate()

    useEffect(()=> {
        const tempData = [];
        for(const items in cartItem) {
            for(const item in cartItem[items]) {
                if(cartItem[items][item] > 0) {
                    tempData.push({
                        _id : items,
                        size : item,
                        quantity : cartItem[items][item],
                    });
                }
            }
        }
        setCartData(tempData); //set the state
    }, [cartItem]);
  return (
    <div className='w-[99vw] min-h-[100vh] p-[20px]
    overflow-hidden bg-gradient-to-l from-[#141414] to-
    [#0c2025]'>
        <div className='h-[8%] w-[100%] text-center mt-[80px]'>
            <Title text1={'YOUR'} text2={'CART'}/>
        </div>

        <div className='w-[100%] h-[92%] flex
        flex-wrap gap-[20px]'>
            {

            }
        </div>
    </div>
  )
}

export default Cart