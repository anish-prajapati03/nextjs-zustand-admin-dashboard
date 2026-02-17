"use client";

import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    TextField,
    Button,
    Select,
    MenuItem,
} from "@mui/material";
import { useCallback } from "react";
import { useEffect, useState } from "react";
import { useProductStore } from "@/store/productStore";
import Link from "next/link";

export default function ProductsPage() {

    const products = useProductStore((s) => s.products);
    const fetchProducts = useProductStore((s) => s.fetchProducts);
    const searchProducts = useProductStore((s) => s.searchProducts);
    const filterCategory = useProductStore((s) => s.filterCategory);

    const [page, setPage] = useState(0);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchProducts(10, page * 10);
    }, [page]);

    const handleSearch = useCallback(() => {
        searchProducts(search);
    }, [search]);


    return (
        <Container>
            <Typography variant="h4" mb={2}>
                Products
            </Typography>

            {/* SEARCH */}
            <TextField
                label="Search product"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mr: 2 }}
            />

            <Button variant="contained" onClick={handleSearch}>
                Search
            </Button>


            {/* CATEGORY FILTER */}
            <Select
                defaultValue=""
                displayEmpty
                sx={{ ml: 2 }}
                onChange={(e) => filterCategory(e.target.value)}
            >
                <MenuItem value="">All Categories</MenuItem>
                <MenuItem value="smartphones">Smartphones</MenuItem>
                <MenuItem value="laptops">Laptops</MenuItem>
                <MenuItem value="fragrances">Fragrances</MenuItem>
                <MenuItem value="skincare">Skincare</MenuItem>
            </Select>

            {/* PRODUCT GRID */}
            {/* PRODUCT GRID */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
                {products.map((product: any) => (
                    <Grid key={product.id} size={{ xs: 12, sm: 6, md: 3 }}>
                        <Link
                            href={`/products/${product.id}`}
                            style={{ textDecoration: "none" }}
                        >
                            <Card>
                                <CardMedia
                                    component="img"
                                    height="160"
                                    image={product.thumbnail}
                                />

                                <CardContent>
                                    <Typography variant="h6">
                                        {product.title}
                                    </Typography>

                                    <Typography>₹ {product.price}</Typography>
                                    <Typography>⭐ {product.rating}</Typography>
                                </CardContent>
                            </Card>
                        </Link>
                    </Grid>
                ))}
            </Grid>


            {/* PAGINATION */}
            <Button
                variant="outlined"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                sx={{ mt: 3, mr: 2 }}
            >
                Previous
            </Button>

            <Button
                variant="outlined"
                onClick={() => setPage(page + 1)}
                sx={{ mt: 3 }}
            >
                Next
            </Button>
        </Container>
    );
}
