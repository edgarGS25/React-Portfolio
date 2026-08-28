export type Project = {
    id: number;
    name: string;
    image: string;
    images: string[];
    imagesMobile: string[];
    summary: string;
    description: string[];
    technologies: string[];
    repository: string;
    live_demo: string;
}
export type Certification = {
    name: string;
    link: string;
    site: string;
}

export const certifications : Certification[] = [
    {
        name: "Fundamentals of Web Development",
        link: "https://platzi.com/p/edgarantoniogs19/ruta/30063-ruta/diploma/detalle/",
        site: "platzi"
    },
    {
        name: "Sofware Engineering Fundamentals",
        link: "https://platzi.com/p/edgarantoniogs19/curso/11997-course/diploma/detalle/",
        site: "platzi"
    },
    {
        name: "JavaScript Total",
        link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-7241967e-1b38-43b5-9f01-98e6fc607442.pdf",
        site: "udemy"
    },
    {
        name: "English A1 level",
        link: "https://platzi.com/p/edgarantoniogs19/ruta/8309-ruta/diploma/detalle/",
        site: "platzi"
    },
    {
        name: "English A2 level",
        link: "https://platzi.com/p/edgarantoniogs19/ruta/12050-ruta/diploma/detalle/",
        site: "platzi"
    },
]

export const technologies = ["html", "css", "javascript", "typescript", "sass", "tailwindcss", "react"]
export const tools = ["vs-code", "git", "github"]

export const projects : Project [] = [
        {
            id: 1,
            name: "Landing Page Batabit",
            image: "Projects/Batabit Web Mockup presentacion.jpg",
            images: [
                "Projects/Batabit/Desktop.png", 
                "Projects/Batabit/Desktop-2.png", 
                "Projects/Batabit/Desktop-3.png"
            ],
            imagesMobile:[
                "Projects/Batabit/Mobile.png", 
                "Projects/Batabit/Mobile-2.png", 
                "Projects/Batabit/Mobile-3.png"
            ],
            summary: "A Landing Page about prices of CryptoCurrency, with adaptability to all of the dispositives.",
            description: [
                
                "Batabit is a Website that can help the users to view different prices of Cryptocurrency. It also has sections like subscription plans and benefits of the Webtsite. In this project I have put in practice what I have learned about CSS and Responsive Desing with the method Mobile-First.", 
            
                "When I have learned to work with JavaScript, I have added the functionality for the plans and currency section, which consists in give to movement when we do click on the arrows that appear in the mobile layout. For the moment the crypto prices are not connected to an API or updated"],

            technologies: ["HTML", "CSS", "JavaScript"],
            repository: "https://github.com/edgarGS25/Batabit",
            live_demo: "https://edgargs25.github.io/Batabit/"
        },


        {
            id: 2,
            name: "Eco Store",
            image: "Projects/Eco Store Web Mockup presentacion.jpg",
            images: [
                "Projects/Eco_Store/Eco-Store-Desktop.png", 
                "Projects/Eco_Store/Wishlist-Desktop.png", 
                "Projects/Eco_Store/Cart-Desktop.png"],
            imagesMobile:[
                "Projects/Eco_Store/Home-Mobile.png", 
                "Projects/Eco_Store/Wishlist-Mobile.png", 
                "Projects/Eco_Store/Cart-Mobile.png"
            ],
            summary: "Design of an e-commerce website with basic functionalities.",
            description: [
                "Eco Store is an e-commerce about ecology products with responsive design using Sass a CSS extension language. I have added a map with Google Maps integration, I did not use the API. I used an iframe tag with the link to the location, which is false", 
            
                "The project began being static, but then I added functionality like a shopping cart and a wishlist working with JavaScript Vanilla",
            
                'I used "addEventListener" for hearing the click event in the shopping cart and wishlist icons by activating the corresponding functions.',
            ],

            technologies: ["HTML", "CSS", "SASS", "JavaScript Vanilla"],
            repository: "https://github.com/edgarGS25/Eco-Store",
            live_demo: "https://edgargs25.github.io/ECO-Store/"
        },

        {
            id: 3,
            name: "Tip calculator",
            image: "Projects/Calculadora propinas presentacion.jpg",
            images: [
                "Projects/Calculadora de propinas/Desktop.jpg", 
                "Projects/Calculadora de propinas/Desktop-2.jpg", 
                "Projects/Calculadora de propinas/Desktop-3.jpg"
            ],
            imagesMobile:[
                
            ],
            summary: "A project whose main function is calculating the total to pay in a restaurant with the percentage of tip.",
            description: [
                "This is a simple project of one page built with React + TypeScript + TailwindCSS, is an app that its main function is calculating the total account of a restaurant including the tip percentage.",

                'For this project I have worked with React using the "useState" hook to handle the logic. At the moment to give click in one item, this is saved in the state in the format of an array and then I used a method of arrays to show the prices in the total component',

                'I created a custom hook to handle different functions and two states: the order state and the tip state. In the custom hook I have created functions like "addItem", "removeItem", and "placeOrder". The function "addItem" first should verify if the item passed by props exists in the array "order" which is in the state, and then it iterates over the array; if the product exists, it sums 1 in the quantity of the object "orderItem".',

                "I used TypeScript for defining the types of data of the objects, and Tailwind CSS for the styles.",
            ],
            technologies: ["React", "TypeScript", "Tailwind CSS"],
            repository: "https://github.com/edgarGS25/Calculadora_propinas",
            live_demo: "https://calculadora-propinasedgs.netlify.app/" 
        },
        
        {
            id: 5,
            name: "Crypto App",
            image: "Projects/CryptoApp-mockup.jpg",
            images: [
                
            ],
            imagesMobile:[
                
            ],
            summary: "Here you can know the prices of cryptos in your local currency.",
            description: [
                "This is a project that shows you the crypto prices in different currencies. It connects to an API but in this case I don't use a key, so it was not necessary to use an environment variable. Like in another project, it uses Axios to connect to an API and to do requests using async/await functions.",

                'Here I have learned how to use the library "Zustand" for creating multiple global states and functions that I can use in different components or pages. I have done this by creating a file called "store" which contains the different states and functions that I need.',
                
                'I also used "zod" by infers the types of the data that I recive from the API.',
            ],
            technologies: ["React", "TypeScript", "Tailwind CSS", "Axios"],
            repository: "https://github.com/edgarGS25/cripto-react-typescript",
            live_demo: "https://crypto-price-dbf8bb.netlify.app/" 
        },
        {
            id: 6,
            name: "Cocktail - Drinks App",
            image: "Projects/DrinksApp-mockup.jpg",
            images: [
                
            ],
            imagesMobile:[
                
            ],
            summary: "This is a project that can show you different recipes for drinks with the ingredients that you need.",
            description: [
                "This project connects to an API and depending on the ingredient that you have inputted in the searcher, it shows a recipe with that ingredient.",

                'This is the first project where I have used "React Router" by creating different routes in the same app; this app contains three pages: Start, Favorites, and Generate with AI.',

                'I have used "Zustand" to create and handle different global states, so that this way I could save recipes on the favorites page.',
                
                'In this project and like other previous projects, I used "zod" to infer the type of data that I received next to when I sent a request to the API.',

                'Here also I have learned how to integrate AI in my app. The page "Generate with AI" works with an API of the "OpenRouter" website; I used an NVIDIA model. I used the method or function "streamText" to show the AI response in real time. In this case, I also need a key, which I have saved in an environment variable for more security.' 
            ],
            technologies: ["React", "TypeScript", "Taiwind CSS", "React Router", "Axios", "AI"],
            repository: "https://github.com/edgarGS25/bebidas-react-typescript",
            live_demo: "https://drinks-c97a46.netlify.app/" 
        },
        {
            id: 7,
            name: "Weather App",
            image: "Projects/WeatherApp-mockup.jpg",
            images: [
                
            ],
            imagesMobile:[
                
            ],
            summary: "This app shows you the current weather, daily weather and hourly weather, you can change the units, such as Celsius and Fahrenheit",
            description: [
                "As a Front-end Developer I implemented connection to two APIs, one for showing suggestions in the searching section, and one for showing the weather, one needs an API key and another is free. This app shows you the current weather, daily weather and hourly weather, you can change the units, such as Celsius and Fahrenheit",

                `I found a challenge when I wanted to make the hourly weather container, the data was separated into 2 arrays, one for the hours and another for the temperatures, and I don't knew how to show both the hour and temperature in the same container but following that one search on the internet I had found the solution. For to use data about two different arrays you can use the parameter index when you use .map().`,
            ],
            technologies: ["React", "TypeScript", "TailwindCSS", "APIS"],
            repository: "https://github.com/edgarGS25/Weather-app",
            live_demo: "https://weather-app-b5e431.netlify.app/" 
        },
        // {
        //     id: 7,
        //     name: "My portfolio",
        //     image: "Projects/portfolio-mockup.jpg",
        //     images: [
                
        //     ],
        //     imagesMobile:[
                
        //     ],
        //     summary: "This is about this site, my web portfolio.",
        //     description: [
        //         "My portfolio was made with JavaScript, but now I have passed the code to React and TypeScript, using React Router for the different pages, and adapting the CSS code for the components.",

        //         'I used a file of TypeScript called "db" where I save the information of the projects in objects format.',

        //         "",

        //         "",
        //     ],
        //     technologies: ["React", "TypeScript", "CSS", "React Router"],
        //     repository: "https://github.com/edgarGS25/Calculadora_propinas",
        //     live_demo: "https://calculadora-propinasedgs.netlify.app/" 
        // },
]
