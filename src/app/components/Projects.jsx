import React from 'react'

const Projects = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Мои проекты</h2>
                <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
                <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                    Вот некоторые из моих последних работ. Каждый проект был уникальным вызовом, который помог мне расти
                    как разработчику.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="project-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300">
                    <div className="h-48 bg-indigo-100 flex items-center justify-center">
                        <svg className="w-16 h-16 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd"
                                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                                clipRule="evenodd"></path>
                        </svg>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Интернет-магазин</h3>
                        <p className="text-gray-600 mb-4">
                            Современный интернет-магазин с адаптивным дизайном, фильтрацией товаров и корзиной покупок.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">React</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">Redux</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">Tailwind CSS</span>
                        </div>
                        <button
                            className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors flex items-center">
                            Подробнее
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7">
                                </path>
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="project-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300">
                    <div className="h-48 bg-indigo-100 flex items-center justify-center">
                        <svg className="w-16 h-16 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd"
                                d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1zm-5 8.274l-.818 2.552c.25.112.526.174.818.174.292 0 .569-.062.818-.174L5 10.274zm10 0l-.818 2.552c.25.112.526.174.818.174.292 0 .569-.062.818-.174L15 10.274z"
                                clipRule="evenodd"></path>
                        </svg>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Дашборд аналитики</h3>
                        <p className="text-gray-600 mb-4">
                            Интерактивный дашборд с графиками и диаграммами для визуализации данных компании.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">Vue.js</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">Chart.js</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">SCSS</span>
                        </div>
                        <button
                            className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors flex items-center">
                            Подробнее
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7">
                                </path>
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="project-card bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300">
                    <div className="h-48 bg-indigo-100 flex items-center justify-center">
                        <svg className="w-16 h-16 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd"
                                d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z"
                                clipRule="evenodd"></path>
                        </svg>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Лендинг для стартапа</h3>
                        <p className="text-gray-600 mb-4">
                            Современный лендинг с анимациями и формой подписки для технологического стартапа.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">HTML5</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">CSS3</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">JavaScript</span>
                            <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">GSAP</span>
                        </div>
                        <button
                            className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors flex items-center">
                            Подробнее
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7">
                                </path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <div className="text-center mt-12">
                <a href="#"
                    className="inline-block border-2 border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-600 hover:text-white transition-colors">
                    Смотреть все проекты
                </a>
            </div>
        </div>
    )
}

export default Projects