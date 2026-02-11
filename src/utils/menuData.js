import chickenCurryImg from '../assets/dishes/chicken_curry.png';
import eggCurryImg from '../assets/dishes/egg_curry.png';
import tawaRotiImg from '../assets/dishes/tawa_roti.png';
import plainRiceImg from '../assets/dishes/plain_rice.png';

export const CATEGORIES = [
    "Chicken Chukan",
    "MuttonChi",
    "Ande ka Funda",
    "Rotis n Rice"
];

export const MENU_ITEMS = [
    // Chicken Chukan
    {
        id: 'chicken-curry-3pc',
        name: 'Chicken Curry - 3 Pieces + 3 Rotis',
        category: 'Chicken Chukan',
        description: 'Traditional home-style chicken curry with 3 pieces and 3 rotis.',
        image: chickenCurryImg,
        price: 199,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.9,
        reviewCount: 19
    },
    {
        id: 'chicken-curry-4pc',
        name: 'Chicken Curry - 4 Pieces',
        category: 'Chicken Chukan',
        description: 'Traditional home-style chicken curry with 4 pieces.',
        image: chickenCurryImg,
        price: 199,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.9,
        reviewCount: 19
    },
    {
        id: 'chicken-curry-500g',
        name: 'Chicken Curry - 500 Gms',
        category: 'Chicken Chukan',
        description: 'Traditional home-style chicken curry - 500 Gms.',
        image: chickenCurryImg,
        price: 349,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.9,
        reviewCount: 19
    },
    {
        id: 'chicken-curry-1kg',
        name: 'Chicken Curry - 1 KG',
        category: 'Chicken Chukan',
        description: 'Traditional home-style chicken curry - 1 KG.',
        image: chickenCurryImg,
        price: 649,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.9,
        reviewCount: 19
    },

    // MuttonChi
    {
        id: 'mutton-curry-3pc',
        name: 'Mutton Curry - 3 Pieces',
        category: 'MuttonChi',
        description: 'Rich and flavorful mutton curry with 3 pieces.',
        image: chickenCurryImg,
        price: 349,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.8,
        reviewCount: 15
    },
    {
        id: 'mutton-curry-500g',
        name: 'Mutton Curry - 500 Gms',
        category: 'MuttonChi',
        description: 'Rich and flavorful mutton curry - 500 Gms.',
        image: chickenCurryImg,
        price: 649,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.8,
        reviewCount: 15
    },
    {
        id: 'mutton-curry-1kg',
        name: 'Mutton Curry - 1 Kg',
        category: 'MuttonChi',
        description: 'Rich and flavorful mutton curry - 1 Kg.',
        image: chickenCurryImg,
        price: 1249,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.8,
        reviewCount: 15
    },

    // Ande ka Funda
    {
        id: 'egg-curry-2eggs',
        name: 'Egg Curry - 2 Eggs + 3 Rotis',
        category: 'Ande ka Funda',
        description: 'Boiled eggs in spicy curry with 2 eggs and 3 rotis.',
        image: eggCurryImg,
        price: 99,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.3,
        reviewCount: 9
    },
    {
        id: 'egg-curry-5eggs',
        name: 'Egg Curry - 5 Eggs',
        category: 'Ande ka Funda',
        description: 'Boiled eggs in spicy curry with 5 eggs.',
        image: eggCurryImg,
        price: 199,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.3,
        reviewCount: 9
    },
    {
        id: 'shakshuka',
        name: 'Shakshuka - 4 Eggs',
        category: 'Ande ka Funda',
        description: 'Middle Eastern dish with poached eggs in tomato sauce - 4 eggs.',
        image: eggCurryImg,
        price: 249,
        isVeg: false,
        hasSpicyOption: true,
        rating: 4.5,
        reviewCount: 12
    },

    // Rotis n Rice
    {
        id: 'tawa-roti',
        name: 'Tawa Roti',
        category: 'Rotis n Rice',
        description: 'Soft whole wheat flatbread cooked on a griddle.',
        image: tawaRotiImg,
        price: 10,
        isVeg: true,
        rating: 4.6,
        reviewCount: 38
    },
    {
        id: 'tawa-roti-butter',
        name: 'Tawa Roti Butter',
        category: 'Rotis n Rice',
        description: 'Soft whole wheat flatbread with butter.',
        image: tawaRotiImg,
        price: 12,
        isVeg: true,
        rating: 4.6,
        reviewCount: 38
    },
    {
        id: 'rice',
        name: 'Rice',
        category: 'Rotis n Rice',
        description: 'Steamed basmati rice, fluffy and perfect for curries.',
        image: plainRiceImg,
        price: 79,
        isVeg: true,
        rating: 4.0,
        reviewCount: 3
    }
];
