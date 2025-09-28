import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import router from '@/router/index.ts';

class HttpClient {
	private instance: AxiosInstance;

	constructor(config: AxiosRequestConfig) {
		this.instance = axios.create(config);

		// 请求拦截
		this.instance.interceptors.request.use(
			(config: InternalAxiosRequestConfig) => {
				// 在这里添加请求前的逻辑，如添加token
				const token = localStorage.getItem('token');
				if (token) {
					config.headers.Authorization = `Bearer ${token}`;
				}
				return config;
			},
			(error) => {
				return Promise.reject(error);
			}
		);

		// 响应拦截
		this.instance.interceptors.response.use(
			(response: AxiosResponse) => {
				if (response.request?.responseType === 'blob') {
					return response.data;
				}

				// 对响应数据做统一处理
				if (response.data.code !== 200) {
					// 处理业务逻辑错误
					// ElMessage.error(response.data.msg || response.data.message);
					switch (response.data.code) {
						case 401:
							router.push('/');
							break;
					}
					return Promise.reject(response.data.msg || response.data.message);
				}
				return response.data.data; // 直接返回有用的数据部分
			},
			(error) => {
				// 处理HTTP错误
				if (error.response) {
					switch (error.response.status) {
						case 401:
							// 处理未授权
							break;
						case 404:
							// 处理404
							// ElMessage.error('请求出错，请确认请求路径');
							break;
						case 500:
							// 处理服务器错误
							// ElMessage.error('服务器异常');
							break;
					}
				}
				return Promise.reject(error);
			}
		);
	}

	// 封装通用请求方法
	public request<T = unknown>(config: AxiosRequestConfig): Promise<T> {
		return this.instance.request(config);
	}

	public get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return this.instance.get(url, config);
	}

	public post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
		return this.instance.post(url, data, config);
	}

	public put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
		return this.instance.put(url, data, config);
	}

	public delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return this.instance.delete(url, config);
	}
}

// 创建实例并导出
const http = new HttpClient({
	baseURL: import.meta.env.VITE_HTTP_PREFIX, // 从环境变量读取
	timeout: 10000 // 10秒超时
});

export default http;
