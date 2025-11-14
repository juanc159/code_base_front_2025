export default [
  {
    title: "Usuarios",
    to: {
      name: null,
    },
    icon: {
      icon: "tabler-user-shield",
    },
    children: [
      {
        title: "Usuarios",
        to: "User-List",
      },
      {
        title: "Roles",
        to: "Role-List",
      },
    ],
    meta: {
      action: "read",
      subject: "users",
    },
  },
];
