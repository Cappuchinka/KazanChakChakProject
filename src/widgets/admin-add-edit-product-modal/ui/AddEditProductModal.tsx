'use client'
import { Input, Modal, Typography, Upload } from "antd";
import {
    addProduct,
    handleOnChangeFieldForm,
    handleOnChangeImage,
    handleOnClickCloseAddEditModal,
    useProductForm,
    useIsLoadingSubmit
} from "@features/product";

export interface AddEditProductModalProps {
    isEdit: boolean;
    isOpen: boolean;
    title: string;
}

const AddEditProductModal = ({
    isEdit,
    isOpen,
    title,
}: AddEditProductModalProps) => {
    const productForm = useProductForm();
    const isLoadingSubmit = useIsLoadingSubmit();

    const fields = [
        {
            label: 'Название',
            value: productForm?.name,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                console.debug(e)
                handleOnChangeFieldForm('name', e.target.value)
            },
        },
        {
            label: 'Вес',
            value: productForm?.weight,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                handleOnChangeFieldForm('weight', Number(e.target.value))
            },
        },
        {
            label: 'Цена',
            value: productForm?.price,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                handleOnChangeFieldForm('price', Number(e.target.value))
            },
        },
        {
            label: 'Ссылка на товар в ВК',
            value: productForm?.product_url,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                handleOnChangeFieldForm('product_url', e.target.value)
            },
        },
    ];

    const { Text } = Typography;

    return (
        <Modal
            title={title}
            open={isOpen}
            onCancel={handleOnClickCloseAddEditModal}
            onOk={() => {
                void addProduct();
            }}
            cancelText="Отменить"
            loading={isLoadingSubmit}
            okText={isEdit ? 'Сохранить' : 'Добавить'}
        >
            <div
                className="flex flex-col gap-4"
            >
                {fields.map((field, i) => (
                    <div
                        key={i}
                        className="flex flex-col gap-1"
                    >
                        <Text>
                            {field.label}
                        </Text>

                        <Input
                            value={field.value}
                            onChange={field.onChange}
                        />
                    </div>
                ))}

                <div
                    className="flex flex-col gap-1"
                >
                    <Text>
                        Файл
                    </Text>

                    <Upload
                        type="drag"
                        multiple={false}
                        maxCount={1}
                        onRemove={() => {
                            handleOnChangeImage(null);
                        }}
                        beforeUpload={(file) => {
                            handleOnChangeImage(file);
                            return false;
                        }}
                    >
                        Загрузить файл
                    </Upload>
                </div>
            </div>
        </Modal>
    );
};

export default AddEditProductModal;
