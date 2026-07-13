import React, { useRef, useState } from 'react'

const Form = () => {

let [products , setProducts] = useState({});
console.log(products);


let formRef=useRef({});
console.log(formRef);



let handleSubmit =(e) =>{
    e.preventDefault();

       let obj = {
        pName:formRef.current.productName.value,
       price:formRef.current.price.value,
       cate:formRef.current.cate.value,
       inmge:formRef.current.image.value,
       }

       setProducts(obj);

}


  return (
    <div className='w-80 h-screen'>
        <h1>hello form in</h1>
        <form onSubmit={handleSubmit} className='flex p-6 rounded-b-lg  gap-4 w-60'>
            <input 
            ref ={(e)=> (formRef.current.productName=e) }
            className='p-2 boder border-gray-500 w-full h-20' type="text" placeholder="product name" />
            <input 
             ref ={(e)=> (formRef.current.price=e) }
             className='p-2 boder border-gray-500 w-full h-20' type="text" placeholder='price' />
            <span>Select categories</span>
            <select  ref ={(e)=> (formRef.current.cate=e) }
            className='p-2 boder border-gray-500 w-full h-20'>
                <option value="Mens">Mens</option>
                <option value="woMen">woMen</option>
                <option value="Kids">Kids</option>
            </select>
            <input  ref ={(e)=> (formRef.current.image=e) } className='p-2 boder border-gray-500 w-full h-20' type="text" placeholder='image' />
            <input className='p-2 boder border-blue-500 w-full h-20' type="button" value="CREATE" />
        </form>
        <h1>{products.pName}</h1>
       <h1>{products.price}</h1>
       <h1>{products.cate}</h1>
       <h1>{products.image}</h1>
    </div>
  )
}

export default Form