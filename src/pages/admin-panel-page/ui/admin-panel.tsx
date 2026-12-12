'use client'
import {
    useEffect
} from "react";
import dayjs from "dayjs";
import 'dayjs/locale/ru';
import ruRU from 'antd/locale/ru_RU';
import {
    ConfigProvider,
    Button,
    DatePicker,
    Divider,
    Spin,
    Typography
} from "antd";
import {
    LoadingOutlined
} from "@ant-design/icons";
import {
    getProductsList,
    handleOnClickOpenAddEditModal,
    useIsOpenAddEditModal,
    useProducts
} from "@features/product";
import {
    useDelivery,
    useDeliveryForm,
    handleOnChangeField,
    useIsLoadingSetDate,
    getDelivery,
    addNewDelivery,
    closeDelivery,
    completeDelivery,
    useIsLoadingGetDelivery,
    useIsLoadingCloseDelivery,
    useIsLoadingCompleteDelivery,
} from "@features/deliveries";
import ProductCard from "@widgets/product-card";
import AddEditProductModal from "@widgets/admin-add-edit-product-modal";
import {exportCurrentDelivery, exportDeliveryOrders} from "@features/offer";

dayjs.locale('ru');

const AdminPanelPage = () => {
    const MSK_TZ = 'Europe/Moscow';

    const products = useProducts();

    useEffect(() => {
        void getProductsList();
    }, []);

    const isOpenAddEditModal = useIsOpenAddEditModal();

    const { Text } = Typography;
    const delivery = useDelivery();
    const deliveryForm = useDeliveryForm();
    const isLoadingGetDelivery = useIsLoadingGetDelivery();
    const isLoadingSetDate = useIsLoadingSetDate();
    const isLoadingCloseDelivery = useIsLoadingCloseDelivery();
    const isLoadingCompleteDelivery = useIsLoadingCompleteDelivery();

    useEffect(() => {
        void getDelivery();
    }, []);

    return (
        <>
            <div
                className="flex flex-row mb-4 items-center gap-4"
            >
                <Text
                    strong
                >
                    Предварительная дата заказа
                </Text>

                {isLoadingGetDelivery ? (
                    <Spin
                        indicator={<LoadingOutlined spin />}
                    />
                ) : (
                    <ConfigProvider
                        locale={ruRU}
                    >
                        <DatePicker
                            value={
                                deliveryForm?.status !== 'completed' ? (
                                deliveryForm?.deadline_date
                                    ? dayjs(deliveryForm.deadline_date).tz(MSK_TZ)
                                    : delivery?.deadline_date
                                        ? dayjs(delivery.deadline_date).tz(MSK_TZ)
                                        : null
                                ) : null
                            }
                            onClear={() => {
                                handleOnChangeField('deadline_date', undefined);
                            }}
                            onChange={(date) => {
                                handleOnChangeField('deadline_date', date ? date.format('YYYY-MM-DDHH:mm:ss') : undefined);
                            }}
                            format="DD-MM-YYYY"
                        />
                    </ConfigProvider>
                )}

                <Button
                    type="primary"
                    onClick={() => {
                        void addNewDelivery();
                    }}
                    loading={isLoadingSetDate}
                >
                    Открыть новую поставку
                </Button>

                <Button
                    color="blue"
                    variant="outlined"
                    onClick={() => {
                        void closeDelivery();
                    }}
                    loading={isLoadingCloseDelivery}
                >
                    Закрыть приём заявок
                </Button>

                <Button
                    color="danger"
                    variant="solid"
                    onClick={() => {
                        void completeDelivery();
                    }}
                    loading={isLoadingCompleteDelivery}
                >
                    Завершить текущую поставку
                </Button>
            </div>

            <div
                className="flex flex-row mb-4 items-center gap-4"
            >
                <Button
                    color="cyan"
                    variant="solid"
                    onClick={() => {
                        void exportCurrentDelivery();
                    }}
                >
                    Скачать прайс-лист текущей поставки
                </Button>

                <Button
                    color="green"
                    variant="solid"
                    onClick={() => {
                        void exportDeliveryOrders();
                    }}
                >
                    Скачать заказы
                </Button>
            </div>

            <Divider>
                Продукты
            </Divider>

            <div
                className="flex flex-col gap-4 items-center justify-center"
            >
                <div
                    className="flex flex-wrap gap-4 items-start w-full"
                >
                    {products?.map((product, index) => (
                        <ProductCard
                            key={index}
                            isAdmin
                            product={product}
                        />
                    ))}
                </div>

                <Button
                    size="large"
                    type="primary"
                    style={{
                        width: "100%",
                    }}
                    onClick={handleOnClickOpenAddEditModal}
                >
                    Добавить товар
                </Button>
            </div>

            <AddEditProductModal
                isEdit={false}
                isOpen={isOpenAddEditModal}
                title="Title"
            />
        </>
    );
};

export default AdminPanelPage;
