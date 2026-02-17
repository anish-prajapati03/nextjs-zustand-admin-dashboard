"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import {
    Container,
    Typography,
    Card,
    CardContent,
    Button,
} from "@mui/material";
import Link from "next/link";

export default function UserDetail({ params }: any) {

    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        api.get(`/users/${params.id}`)
            .then((res) => setUser(res.data));
    }, [params.id]);

    if (!user) return <p>Loading...</p>;

    return (
        <Container>
            <Card sx={{ mt: 4 }}>
                <CardContent>

                    <Typography variant="h4">
                        {user.firstName} {user.lastName}
                    </Typography>

                    <Typography>Email: {user.email}</Typography>
                    <Typography>Phone: {user.phone}</Typography>
                    <Typography>Gender: {user.gender}</Typography>
                    <Typography>Age: {user.age}</Typography>

                    <Typography sx={{ mt: 2 }}>
                        Company: {user.company?.name}
                    </Typography>

                    <Button
                        component={Link}
                        href="/users"
                        variant="contained"
                        sx={{ mt: 3 }}
                    >
                        Back to Users
                    </Button>

                </CardContent>
            </Card>
        </Container>
    );
}
