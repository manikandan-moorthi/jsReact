import React, { useContext } from "react";
import { UserContext } from "./App";

export default function Home() {

    const username = useContext(UserContext);

    return (
        <div>
            <h2>Hello, {username}</h2>
        </div>
    );f
}