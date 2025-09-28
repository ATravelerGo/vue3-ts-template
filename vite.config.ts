import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, __dirname);
	return {
		plugins: [vue()],
		resolve: {
			alias: {
				'@': path.resolve(__dirname, 'src')
			}
		},
		build: {
			outDir: 'dist', // 打包目录
			assetsDir: 'static', // 静态资源目录（js, css, img）
			sourcemap: false, // 生产环境关闭 source map
			minify: 'esbuild', // 可选 esbuild（快）或 terser（可配）
			rollupOptions: {
				output: {
					// JS：入口文件和动态导入的 chunk
					entryFileNames: 'static/js/[name]-[hash].js',
					chunkFileNames: 'static/js/[name]-[hash].js',
					// 静态资源文件：图片、字体、CSS 等
					assetFileNames: (assetInfo) => {
						const ext = assetInfo.name?.split('.').pop();

						// 根据文件类型分目录
						if (/css/i.test(ext!)) return 'static/css/[name]-[hash][extname]';
						if (/(png|jpe?g|gif|svg|webp|ico)/i.test(ext!)) return 'static/img/[name]-[hash][extname]';
						if (/(ttf|woff2?|eot)/i.test(ext!)) return 'static/fonts/[name]-[hash][extname]';

						// 其他默认放 assets
						return 'static/assets/[name]-[hash][extname]';
					}
				}
			},

			chunkSizeWarningLimit: 1000 // 单文件超过多少 KB 警告
		},
		//服务器配置
		server: {
			//配置端口
			//host: '0.0.0.0', //本机地址
			//port:5000,  //通过5000端口号访问
			strictPort: true,
			proxy: {
				[env.VITE_HTTP_PREFIX]: {
					//目的地址 => 代理服务器,需要向该地址发起请求
					target: env.VITE_HTTP_BASE_URL, //测试环境
					//是否跨域
					changeOrigin: true,
					rewrite: (path) => {
						return path.replace(new RegExp(`^${env.VITE_HTTP_PREFIX}`), '');
					}
				}
			}
		}
	};
});
