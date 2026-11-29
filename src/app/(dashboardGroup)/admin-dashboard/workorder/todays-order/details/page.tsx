'use client'

import OrderDetailsPage from '@/components/module/workorder/order-details-page';
import Breadcrumb from '@/shared/breadcrumb';
import { useSearchParams } from 'next/navigation';


const OrderDetails = () => {
  const params = useSearchParams()
  const id = params.get('id')

  const backHref = '/admin-dashboard/workorder/todays-order'
  return (
    <div className=" mx-auto py-6 px-4 w-full">
      <Breadcrumb
        backHref={backHref}
        back="Todays Orders"
        current="Order Details"
      />
      <OrderDetailsPage
        id={id as string}
        backHref={backHref}
      />
    </div>
  );
};

export default OrderDetails;