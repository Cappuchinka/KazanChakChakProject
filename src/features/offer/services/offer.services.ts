import * as XLSX from 'xlsx';
import { getSupabase } from "@shared/api";

export async function exportCurrentDelivery() {
    const supabase = getSupabase();

    const { data: delivery, error: deliveryError } = await supabase
        .from('deliveries')
        .select('id, deadline_date')
        .eq('status', 'open')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

    if (deliveryError) {
        throw new Error(deliveryError.message);
    }

    if (!delivery) {
        throw new Error('Нет открытой поставки');
    }

    const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select(`
      id,
      status,
      order_items (
        product_id,
        product_name,
        unit_price,
        weight,
        quantity
      )
    `)
        .eq('delivery_id', delivery.id)
        .neq('status', 'cancelled');

    if (ordersError) {
        throw new Error(ordersError.message);
    }

    // 3. Собираем все позиции заказов
    const items = (orders ?? []).flatMap(order =>
        order.order_items ?? []
    );

    if (items.length === 0) {
        throw new Error('В текущей поставке пока нет товаров');
    }

    const groupedItems = new Map<string, {
        product_id: string | null;
        product_name: string;
        weight: number;
        unit_price: number;
        quantity: number;
        total: number;
    }>();

    for (const item of items) {
        const key = [
            item.product_id ?? item.product_name,
            item.weight,
            item.unit_price,
        ].join('_');

        const existing = groupedItems.get(key);

        if (existing) {
            existing.quantity += item.quantity;
            existing.total += item.unit_price * item.quantity;
        } else {
            groupedItems.set(key, {
                product_id: item.product_id,
                product_name: item.product_name,
                weight: item.weight,
                unit_price: item.unit_price,
                quantity: item.quantity,
                total: item.unit_price * item.quantity,
            });
        }
    }

    const rows = Array.from(groupedItems.values());

    const excelData = rows.map((item, index) => ({
        '№': index + 1,
        'Товар': item.product_name,
        'Вес (г)': item.weight,
        'Цена за шт.': item.unit_price,
        'Количество': item.quantity,
        'Сумма': item.total,
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);

    worksheet['!cols'] = [
        { wch: 6 },
        { wch: 45 },
        { wch: 12 },
        { wch: 16 },
        { wch: 14 },
        { wch: 16 },
    ];

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        'Товары поставки'
    );

    const fileName = `Поставка_${delivery.deadline_date}.xlsx`;

    XLSX.writeFile(workbook, fileName);

    return {
        deliveryId: delivery.id,
        productsCount: rows.length,
        totalQuantity: rows.reduce(
            (sum, item) => sum + item.quantity,
            0
        ),
        totalAmount: rows.reduce(
            (sum, item) => sum + item.total,
            0
        ),
    };
}

export async function exportDeliveryOrders() {
    const supabase = getSupabase();

    const { data: delivery, error: deliveryError } = await supabase
        .from('deliveries')
        .select('id, deadline_date')
        .eq('status', 'open')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

    if (deliveryError) {
        throw new Error(deliveryError.message);
    }

    if (!delivery) {
        throw new Error('Нет открытой поставки');
    }

    const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select(`
            id,
            customer_name,
            phone,
            email,
            total_amount,
            status,
            created_at,
            order_items (
                product_name,
                weight,
                quantity,
                unit_price
            )
        `)
        .eq('delivery_id', delivery.id)
        .neq('status', 'cancelled')
        .order('created_at', { ascending: true });

    if (ordersError) {
        throw new Error(ordersError.message);
    }

    if (!orders?.length) {
        throw new Error('В текущей поставке пока нет заказов');
    }

    const excelData = orders.flatMap((order) =>
        (order.order_items ?? []).map((item) => ({
            'Покупатель': order.customer_name,
            'Телефон (4 цифры)': order.phone,
            'Email': order.email,
            'Товар': item.product_name,
            'Граммовка (г)': item.weight,
            'Количество': item.quantity,
            'Цена за шт.': item.unit_price,
            'Стоимость позиции': item.unit_price * item.quantity,
            'Общая стоимость корзины': order.total_amount,
            'Статус заказа': order.status,
            'Дата заказа': new Date(order.created_at).toLocaleString('ru-RU'),
        }))
    );

    // 4. Создаём лист Excel
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    worksheet['!cols'] = [
        { wch: 25 },
        { wch: 20 },
        { wch: 30 },
        { wch: 45 },
        { wch: 15 },
        { wch: 14 },
        { wch: 14 },
        { wch: 20 },
        { wch: 24 },
        { wch: 18 },
        { wch: 22 },
    ];

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        'Заказы покупателей'
    );

    const fileName = `Заказы_${delivery.deadline_date}.xlsx`;

    XLSX.writeFile(workbook, fileName);

    return {
        ordersCount: orders.length,
        rowsCount: excelData.length,
        deadline: delivery.deadline_date,
    };
}

