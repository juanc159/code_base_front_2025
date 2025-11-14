// // index.ts
// import companies from "../companies";
// import home from "../home";
// import users from "../users";

// import { useAuthenticationStore } from "@/stores/useAuthenticationStore";

// const authenticationStore = useAuthenticationStore();
// const { user, company } = storeToRefs(authenticationStore);

// const menu = computed(() => {
//   if (
//     user.value?.role_id === ROLE_SUPERADMIN_UUID &&
//     company.value.id == null
//   ) {
//     return companies;
//   } else {
//     return [...home, ...users];
//   }
// });

// export default menu.value;

import type { VerticalNavItems } from "@/@layouts/types";

import { useAuthenticationStore } from "@/stores/useAuthenticationStore";

const { getMenuData } = storeToRefs(useAuthenticationStore());

export default getMenuData as VerticalNavItems;
