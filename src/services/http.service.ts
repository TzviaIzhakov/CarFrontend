import axios, { type AxiosInstance, type AxiosRequestConfig, AxiosError, type Method } from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '//localhost:3030/api/';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

type HttpService = {
	get<TResponse = unknown, TParams = unknown>(endpoint: string, params?: TParams): Promise<TResponse>;
	post<TResponse = unknown, TBody = unknown>(endpoint: string, body?: TBody): Promise<TResponse>;
	put<TResponse = unknown, TBody = unknown>(endpoint: string, body?: TBody): Promise<TResponse>;
	delete<TResponse = unknown, TBody = unknown>(endpoint: string, body?: TBody): Promise<TResponse>;
};

const axiosInstance: AxiosInstance = axios.create({
	withCredentials: true,
});

export const httpService: HttpService = {
	async get(endpoint, params) {
		return await ajax(endpoint, 'GET', params);
	},
	async post(endpoint, body) {
		return await ajax(endpoint, 'POST', body);
	},
	async put(endpoint, body) {
		return await ajax(endpoint, 'PUT', body);
	},
	async delete(endpoint, body) {
		return await ajax(endpoint, 'DELETE', body);
	},
};

const ajax = async <TResponse = unknown, TData = unknown>(endpoint: string, method: HttpMethod = 'GET', data?: TData): Promise<TResponse> => {
	try {
		const config: AxiosRequestConfig<TData> = {
			url: `${BASE_URL}${endpoint}`,
			method: method as Method,
			data,
			params: method === 'GET' ? data : undefined,
			withCredentials: true,
		};

		const res = await axiosInstance.request<TResponse>(config);
		return res.data;
	} catch (error: unknown) {
		const err = error as AxiosError<unknown>;

		console.log(`Had Issues ${method}ing to the backend, endpoint: ${endpoint}, with data: `, data);
		console.dir(err);

		if (err.response?.status === 401) {
			sessionStorage.clear();
			window.location.assign('/');
		}

		throw err;
	}
};
