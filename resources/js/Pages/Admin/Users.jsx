import AdminLayout from "../Layouts/AdminLayout";
import { Table } from "flowbite-react";

export default function Users({ admins, cashiers }) {
  return (
    <AdminLayout current="/admin/users">
      <h1 className="text-lg font-semibold mb-3">Admins</h1>
      <div className="overflow-x-auto mb-6">
        <Table hoverable>
          <Table.Head>
            <Table.HeadCell className="bg-gray-700 text-white">Username</Table.HeadCell>
            <Table.HeadCell className="bg-gray-700 text-white">
              <span className="sr-only">Edit</span>
            </Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y">
            {admins.map((admin) => (
              <Table.Row key={admin.id} className="*:border-gray-700 hover:bg-gray-900 bg-gray-800 transition-colors">
                <Table.Cell className="whitespace-nowrap font-medium text-white">
                  {admin.name}
                </Table.Cell>
                <Table.Cell>
                  <a href="#" className="font-medium hover:underline text-cyan-500">
                    Edit
                  </a>
                </Table.Cell>
              </Table.Row>
            ))
            }
          </Table.Body>
        </Table>
      </div>
      <h1 className="text-lg font-semibold mb-3">Cashiers</h1>
      <div className="overflow-x-auto">
        <Table hoverable>
          <Table.Head>
            <Table.HeadCell className="bg-gray-700 text-white">Username</Table.HeadCell>
            <Table.HeadCell className="bg-gray-700 text-white">
              <span className="sr-only">Edit</span>
            </Table.HeadCell>
          </Table.Head>
          <Table.Body className="divide-y">
            {cashiers.map((cashier) => (
              <Table.Row key={cashier.id} className="*:border-gray-700 hover:bg-gray-900 bg-gray-800 transition-colors">
                <Table.Cell className="whitespace-nowrap font-medium text-white">
                  {cashier.name}
                </Table.Cell>
                <Table.Cell>
                  <a href="#" className="font-medium hover:underline text-cyan-500">
                    Edit
                  </a>
                </Table.Cell>
              </Table.Row>
            ))
            }
          </Table.Body>
        </Table>
      </div>
    </AdminLayout >
  );
}