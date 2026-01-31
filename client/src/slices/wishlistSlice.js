import { createSlice } from '@reduxjs/toolkit';

const initialState = localStorage.getItem('wishlist')
    ? JSON.parse(localStorage.getItem('wishlist'))
    : { wishlistItems: [] };

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        addToWishlist: (state, action) => {
            const item = action.payload;
            const existItem = state.wishlistItems.find((x) => x.product === item.product);

            if (existItem) {
                // If it already exists, update it (though for wishlist it might just be the same)
                state.wishlistItems = state.wishlistItems.map((x) =>
                    x.product === existItem.product ? item : x
                );
            } else {
                state.wishlistItems = [...state.wishlistItems, item];
            }
            localStorage.setItem('wishlist', JSON.stringify(state));
        },
        removeFromWishlist: (state, action) => {
            state.wishlistItems = state.wishlistItems.filter((x) => x.product !== action.payload);
            localStorage.setItem('wishlist', JSON.stringify(state));
        },
        clearWishlist: (state, action) => {
            state.wishlistItems = [];
            localStorage.setItem('wishlist', JSON.stringify(state));
        }
    },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;

export default wishlistSlice.reducer;
