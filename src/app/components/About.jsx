import React from 'react'

const About = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Обо мне</h2>
                <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
            </div>

            <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-10 md:mb-0">
                    <div className="bg-indigo-100 rounded-lg p-6 md:p-10 relative">
                        <div className="absolute -top-4 -left-4 w-8 h-8 bg-indigo-600 rounded-full"></div>
                        <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-indigo-600 rounded-full"></div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Мой путь в разработке</h3>
                        <p className="text-gray-600 mb-6">
                            Я фронтенд-разработчик с опытом создания современных веб-приложений. Моя страсть к созданию
                            интуитивно понятных и привлекательных пользовательских интерфейсов привела меня к изучению
                            различных фреймворков и библиотек.
                        </p>
                        <p className="text-gray-600">
                            Я постоянно совершенствую свои навыки и слежу за последними тенденциями в мире
                            веб-разработки, чтобы создавать современные и эффективные решения.
                        </p>
                    </div>
                </div>

                <div className="md:w-1/2 md:pl-10">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Мои навыки</h3>

                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-700 font-medium">HTML & CSS</span>
                            <span className="text-indigo-600 font-medium">95%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[95%]"></div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-700 font-medium">JavaScript</span>
                            <span className="text-indigo-600 font-medium">90%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[90%]"></div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-700 font-medium">React</span>
                            <span className="text-indigo-600 font-medium">85%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[85%]"></div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-700 font-medium">UI/UX Design</span>
                            <span className="text-indigo-600 font-medium">80%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full w-[80%]"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About