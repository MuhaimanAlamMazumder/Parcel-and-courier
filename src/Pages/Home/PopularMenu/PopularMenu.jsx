import React, { useEffect, useState } from 'react';
import SectionTitle from '../../../components/SectionTitle/SectionTitle';
import MenuItem from '../../Shared/MenuItem/MenuItem';

const PopularMenu = () => {
    const [items, setItems] = useState([]);

    useEffect(()=>{

       

        fetch('items.json')
        .then(res => res.json())
        .then(data => {
            const popularItems = data.filter(item => item.category === 'popular');
            setItems(popularItems)})
        


    },[])
    return (
        <section className='mb-12'>

            <SectionTitle heading="Form our items"
            subHeading="Popular delivery items">

                
            </SectionTitle>
            <div className='grid md:grid-cols-2 gap-10'>
                {
                    items.map(item=> <MenuItem key={item._id} item={item}></MenuItem>)
                }
            </div>
            
        </section>
    );
};

export default PopularMenu;