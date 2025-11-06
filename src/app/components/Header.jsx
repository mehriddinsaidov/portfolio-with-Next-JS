import Image from 'next/image'
import React from 'react'
import avatar from '@/assets/avatar.png'

const Header = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-10 md:mb-0">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4">
                        Привет, я <span className="text-indigo-600">Фронтенд-разработчик</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Создаю современные и отзывчивые веб-приложения с помощью передовых технологий
                    </p>
                    <div className="flex flex-wrap gap-3 mb-8">
                        <span className="skill-tag px-3 py-1 rounded-full text-sm font-medium">HTML5</span>
                        <span className="skill-tag px-3 py-1 rounded-full text-sm font-medium">CSS3</span>
                        <span className="skill-tag px-3 py-1 rounded-full text-sm font-medium">JavaScript</span>
                        <span className="skill-tag px-3 py-1 rounded-full text-sm font-medium">React</span>
                        <span className="skill-tag px-3 py-1 rounded-full text-sm font-medium">Next</span>
                        <span className="skill-tag px-3 py-1 rounded-full text-sm font-medium">Tailwind CSS</span>
                    </div>
                    <div className="flex space-x-4">
                        <a href="#projects"
                            className="gradient-bg text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
                            Мои проекты
                        </a>
                        <a href="#contact"
                            className="bg-white text-indigo-600 border border-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors">
                            Связаться
                        </a>
                    </div>
                </div>
                <div className="md:w-1/2 flex justify-center">
                    <div className="relative w-64 h-64 md:w-110 md:h-110">
                        <Image src={avatar} alt='' className='rounded-[50%] w-full h-full object-cover object-[center_20%]' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header