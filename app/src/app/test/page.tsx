import Blog from "../dashboard/page";
import { Suspense } from "react";
import BaseInput from "../components/base-input/BaseInput";
export default function Test() {
    return (
        <Suspense fallback={<div>loading...</div>}>
            <Blog />
        </Suspense>
    );
}
