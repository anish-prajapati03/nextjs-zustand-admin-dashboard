"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import {
    Container,
    Typography,
    Button,
} from "@mui/material";
import Link from "next/link";

export default function ProductDetail({ params }: any) {

    const [product, setProduct] = useState<any>(null);

    useEffect(() => {
        api.get(`/products/${params.id}`)
            .then((res) => setProduct(res.data));
    }, [params.id]);

    if (!product) return <p>Loading...</p>;

    return (
        <Container>
            <Typography variant="h4">{product.title}</Typography>

            <img
                src={product.thumbnail}
                width="300"
                style={{ marginTop: "20px" }}
            />

            <Typography mt={2}>
                {product.description}
            </Typography>

            <Typography mt={2}>
                Price: ₹ {product.price}
            </Typography>

            <Typography>
                Rating: ⭐ {product.rating}
            </Typography>

            <Button
                variant="contained"
                component={Link}
                href="/products"
                sx={{ mt: 3 }}
            >
                Back to Products
            </Button>
        </Container>
    );
}
