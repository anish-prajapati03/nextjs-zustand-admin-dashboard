"use client";

import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import React from "react";

function ProductCard({ product }: any) {
    return (
        <Card>
            <CardMedia component="img" height="160" image={product.thumbnail} />
            <CardContent>
                <Typography variant="h6">{product.title}</Typography>
                <Typography>₹ {product.price}</Typography>
                <Typography>⭐ {product.rating}</Typography>
            </CardContent>
        </Card>
    );
}

export default React.memo(ProductCard);
