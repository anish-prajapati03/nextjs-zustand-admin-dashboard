"use client";

import { Container, TextField, Button } from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function Login() {
    const login = useAuthStore((s) => s.login);
    const router = useRouter();

    const [u, setU] = useState("");
    const [p, setP] = useState("");

    const handleLogin = async () => {
        const ok = await login(u, p);
        if (ok) router.push("/dashboard");
        else alert("Login failed");
    };

    return (
        <Container maxWidth="sm">
            <TextField label="Username" fullWidth onChange={e => setU(e.target.value)} />
            <TextField label="Password" type="password" fullWidth onChange={e => setP(e.target.value)} />
            <Button variant="contained" fullWidth onClick={handleLogin}>
                Login
            </Button>
        </Container>
    );
}
