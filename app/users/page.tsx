"use client";

import {
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Container,
    TextField,
    Button,
    Typography,
} from "@mui/material";

import { useEffect, useState } from "react";
import { useUserStore } from "@/store/userStore";
import Link from "next/link";

export default function UsersPage() {

    const users = useUserStore((state: any) => state.users);
    const fetchUsers = useUserStore((state: any) => state.fetchUsers);
    const searchUsers = useUserStore((state: any) => state.searchUsers);


    const [page, setPage] = useState(0);
    const [search, setSearch] = useState("");

    // load users
    useEffect(() => {
        fetchUsers(10, page * 10);
    }, [page]);

    return (
        <Container>
            <Typography variant="h4">Users List</Typography>

            {/* SEARCH */}
            <TextField
                label="Search user"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mr: 2, mt: 2 }}
            />

            <Button
                variant="contained"
                onClick={() => searchUsers(search)}
            >
                Search
            </Button>

            {/* TABLE */}
            <Table sx={{ mt: 3 }}>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Gender</TableCell>
                        <TableCell>Phone</TableCell>
                        <TableCell>Company</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {users.map((user: any) => (
                        <TableRow key={user.id}>
                            <TableCell>
                                <Link href={`/users/${user.id}`}>
                                    {user.firstName} {user.lastName}
                                </Link>
                            </TableCell>

                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.gender}</TableCell>
                            <TableCell>{user.phone}</TableCell>
                            <TableCell>{user.company?.name}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* PAGINATION */}
            <Button
                variant="outlined"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                sx={{ mt: 2, mr: 2 }}
            >
                Previous
            </Button>

            <Button
                variant="outlined"
                onClick={() => setPage(page + 1)}
                sx={{ mt: 2 }}
            >
                Next
            </Button>
        </Container>
    );
}
