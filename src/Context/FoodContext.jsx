import React, { createContext, useEffect, useState } from 'react'

export const FoodContextvar = createContext();
const FoodContext = ({ children }) => {
    const FoodData = [
        {
            id: 1,
            name: "Pancakes",
            Category: "breakfast",
            image: "https://www.tasteofhome.com/wp-content/uploads/2025/02/Yogurt-Pancakes_EXPS_TOHD24_36477_KristinaVanni_5.jpg"
        },
        {
            id: 2,
            name: "Omlets",
            Category: "breakfast",
            image: "https://happietrio.com/wp-content/uploads/2016/06/masalaomlet2.jpg"
        },
        {
            id: 3,
            name: "Idli Sambhar",
            Category: "breakfast",
            image: "https://shwetainthekitchen.com/wp-content/uploads/2022/01/Idli-Sambar.jpg"
        },
        {
            id: 4,
            name: "Veg Biryani",
            Category: "lunch",
            image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/09/veg-biryani-vegetable-biryani.jpg"
        },
        {
            id: 5,
            name: "Dal Makhni",
            Category: "lunch",
            image: "https://www.pureindianfoods.com/cdn/shop/articles/Dal-Makhani.webp?v=1753479167"
        },
        {
            id: 6,
            name: "Palak Paneer",
            Category: "lunch",
            image: "https://www.whiskaffair.com/wp-content/uploads/2014/07/Palak-Paneer-2-3.jpg"
        },
        {
            id: 7,
            name: "Chole Bhature",
            Category: "dinner",
            image: "https://holycowvegan.net/wp-content/uploads/2025/11/chole-bhature-4.jpg"
        }, {
            id: 8,
            name: "Rajma Chawal",
            Category: "dinner",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXcuWx6YEXMgCYjrYPkoAgg3xib7U9VeoqcA&s"
        },
        {
            id: 9,
            name: "Paneer Butter Masala",
            Category: "dinner",
            image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/07/paneer-butter-masala-recipe.jpg"
        },
        {
            id: 10,
            name: "Kadai Paneer",
            Category: "dinner",
            image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/kadai-paneer-recipe.jpg"
        }
    ];


    const [food, setfood] = useState(FoodData);
    // console.log(food);


    return (
        <FoodContextvar.Provider value={food}>
            {children}
        </FoodContextvar.Provider>
    )
}

export default FoodContext;
