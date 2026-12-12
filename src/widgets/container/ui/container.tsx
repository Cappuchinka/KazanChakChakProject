import { ReactNode } from "react";
import { classes } from "@widgets/container";

const Container = ({
    children,
}: {
    children: ReactNode;
}) => {
    return (
        <div
            className={classes.pageContainer}
        >
            {children}
        </div>
    );
};

export default Container;
