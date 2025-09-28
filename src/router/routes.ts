const routes = [
	{
		path: '/',
		name: 'Login',
		component: () => import('@/pages/login/index.vue')
	},
	{
		path: '/register',
		name: 'Register',
		component: () => import('@/pages/register/index.vue')
	}

	// {
	// 	path: '/:pathMatch(.*)*', // 捕获所有未匹配的路径
	// 	name: 'NotFound',
	// 	component: NotFound // 渲染 NotFound 组件
	// }
];

export default routes;
