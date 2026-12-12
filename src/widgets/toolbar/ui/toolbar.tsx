"use client";

import Link from "next/link";
import cn from "classnames";
import { useCurrentUser } from "@features/auth";
import { classes } from "@widgets/toolbar";
import { useDelivery } from "@features/deliveries";
import { Typography } from "antd";
import dayjs from "dayjs";

const Toolbar = () => {
    const { isAuthenticated, role } = useCurrentUser();
    const navItems = [
        {
            label: "Продукты",
            href: "/products",
            visible: true
        },
        {
            label: "Корзина",
            href: "/cart",
            visible: true
        },
        {
            label: "Админ Панель",
            href: "/admin-panel",
            visible: isAuthenticated && role === "admin",
        },
    ];

    const toolbarClassName = cn({
        [classes.toolbar]: true,
        ["flex flex-row items-center"]: true,
    });

    const { Text, Title } = Typography;

    const delivery = useDelivery();

    const DeliveryToolbarStatus = () => {
        let status: React.ReactNode;

        switch (delivery?.status) {
            case 'open':
                status = (
                    <Text>
                        Приём заявок <b>открыт</b> до {dayjs(delivery.deadline_date).format('DD.MM.YYYY')}
                    </Text>
                );
                break;
            case 'closed':
                status = (
                    <Text>
                        Приём заявок <b>закрыт</b>. Заказ <b>в работе</b>
                    </Text>
                );
                break;
            case 'completed':
                status = (
                    <Text>
                        В ожидании
                    </Text>
                );
                break;
            default:
                status = (
                    <Text>
                        В ожидании
                    </Text>
                );
                break;
        }

        return status;
    }

    return (
        <div
            className={toolbarClassName}
        >
            <Link
                href="/"
            >
                <Title
                    level={4}
                    className="whitespace-nowrap items-center"
                    style={{
                        marginBottom: 'unset'
                    }}
                >
                    KazanChakChak
                </Title>
            </Link>

            <div
                className="whitespace-nowrap"
            >
                {DeliveryToolbarStatus()}
            </div>

            <div
                className="flex flex-row items-center gap-5 w-full"
            >
                {navItems.filter((item) => item.visible).map((navItem, index) =>
                    isAuthenticated ? (
                        <Link
                            key={index}
                            href={navItem.href}
                        >
                            <Title
                                level={5}
                                className="whitespace-nowrap"
                                style={{
                                    marginBottom: 'unset'
                                }}
                            >
                                {navItem.label}
                            </Title>
                        </Link>
                    ) : (
                        <Link href={navItem.href} key={navItem.href}>
                            <span>{navItem.label}</span>
                        </Link>
                    ),
                )}
            </div>

            {!isAuthenticated ? (
                <div>
                    <Link
                        href="/auth"
                        className="whitespace-nowrap"
                    >
                        Вход (Админ)
                    </Link>
                </div>
            ) : (
                <div>
                    Админ
                </div>
            )}
        </div>
    );
};

export default Toolbar;
