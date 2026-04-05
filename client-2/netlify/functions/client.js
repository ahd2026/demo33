let clients = [];

exports.handler = async (event) => {
  const method = event.httpMethod;

  // 📥 جلب البيانات
  if (method === "GET") {
    return {
      statusCode: 200,
      body: JSON.stringify(clients)
    };
  }

  // ➕ إضافة عميل
  if (method === "POST") {
    const data = JSON.parse(event.body);

    clients.unshift(data);

    return {
      statusCode: 200,
      body: JSON.stringify(clients)
    };
  }

  // ✏️ تعديل عميل
  if (method === "PUT") {
    const { index, newData } = JSON.parse(event.body);

    clients[index] = newData;

    return {
      statusCode: 200,
      body: JSON.stringify(clients)
    };
  }

  // ❌ حذف عميل
  if (method === "DELETE") {
    const { index } = JSON.parse(event.body);

    clients.splice(index, 1);

    return {
      statusCode: 200,
      body: JSON.stringify(clients)
    };
  }

  // ⚠️ أي طلب غير معروف
  return {
    statusCode: 405,
    body: JSON.stringify({ message: "Method Not Allowed" })
  };
};