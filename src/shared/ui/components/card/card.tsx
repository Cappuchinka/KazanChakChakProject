import { ReactNode } from "react";

export interface CardProps {
    key?: string | number;
    children: ReactNode;
}

export const Card = ({
    key,
    children,
}: CardProps) => {
    return (
        <div
            key={key}
            className="border border-gray-300 rounded-lg p-4 shadow-sm"
        >
            {children}
        </div>
    );
};

export default Card;
