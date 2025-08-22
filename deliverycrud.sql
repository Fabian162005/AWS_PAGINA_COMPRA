-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 05-06-2025 a las 09:13:48
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `deliverycrud`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `food`
--

CREATE TABLE `food` (
  `id` int(11) NOT NULL,
  `categoria` varchar(50) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `imgUrl` varchar(255) DEFAULT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `precio` decimal(6,2) DEFAULT NULL,
  `stock` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `food`
--

INSERT INTO `food` (`id`, `categoria`, `descripcion`, `imgUrl`, `nombre`, `precio`, `stock`) VALUES
(1, 'Pizzas', 'Cerdo desmenuzado en salsa barbacoa, cebolla caramelizada y cilantro fresco.', '/img/img-comida/pizzabbq.png', 'Pizza BBQ Pulled Pork', 10.00, 10),
(2, 'Sushi', 'Corte premium de atún sobre arroz sazonado. Para puristas del sushi.', '/img/img-comida/nigiri.png', 'Nigiri de Atun', 15.00, 50),
(3, 'Sushi', 'Atún fresco, aguacate y salsa picante envueltos en alga nori.', '/img/img-comida/rollatun.png', 'Roll de Atún Picante', 16.00, 30),
(4, 'Bebidas', 'Burbujas refrescantes con pulpa de maracuyá natural, jugo de lima y un toque de jengibre. ¡Explosión tropical en cada sorbo!', '/img/img-comida/maracuya.png', 'Maracuyá Sparkling', 5.00, 20),
(5, 'Bebidas', 'Limonada fresca con hielo y menta.', '/img/img-comida/limonada.png', 'Limonada Natural', 5.00, 30),
(6, 'Postres', 'Clásico flan casero con caramelo líquido y un toque de vainilla. Cremoso y ligero', '/img/img-comida/flan.png', 'Flan de Vainilla', 5.00, 20),
(7, 'Sushi', 'Frescas lonchas de salmón servidas con wasabi y jengibre.', '/img/img-comida/sashimisalmon.png', 'Sashimi de Salmón', 18.00, 30),
(8, 'Postres', 'Brownie caliente acompañado de helado de vainilla.', '/img/img-comida/brownieH.png', 'Brownie con Helado', 7.00, 50),
(9, 'Ensaladas', 'Mezcla de lechugas, tomate cherry, pepino, aceitunas kalamata, queso feta y aderezo de limón.', '/img/img-comida/bowldequinoa.png', 'Bowl de Quinoa', 10.00, 30),
(10, 'Pizzas', 'Salsa de tomate, mozzarella fresca, albahaca y un toque de aceite de oliva. La esencia de Italia.', '/img/img-comida/pizzamargarita.png', 'Pizza Margarita Clásica', 11.00, 50),
(11, 'Sushi', 'Salmón fresco, aguacate y pepino envueltos en alga nori y arroz. Incluye salsa de soja y wasabi.', '/img/img-comida/rollaguacate.png', 'Roll de Salmón y Aguacate', 15.00, 30),
(12, 'Ensaladas', 'Lechuga romana fresca, trozos de pollo grillé, croutons caseros, queso parmesano rallado y aderezo César clásico. Opción con extra de pollo disponible.', '/img/img-comida/cesarconpollo.png', 'Ensalada César con Pollo', 9.00, 20),
(13, 'Sushi', 'Camarón empanizado en tempura, aguacate y salsa eel. Crujiente y cremoso.', '/img/img-comida/tempuraroll.png', 'Tempura Roll de Camarón', 15.00, 20),
(14, 'Pizzas', 'Berenjena asada, tomates secos, queso vegano de anacardos y pesto sin lácteos.', '/img/img-comida/pizzaberenjena.png', 'Pizza vegana de Berenjena', 10.00, 20),
(15, 'Bebidas', 'Té de flor de clitoria (azul natural) con miel de lavanda. Cambia a púrpura con limón. ¡Mágico y sin cafeína!', '/img/img-comida/teazul.png', 'Té Azul Butterfly', 5.00, 20),
(16, 'Sushi', 'Selección de salmón, atún y hamachi fresco. Acompañado de jengibre y wasabi.', '/img/img-comida/sashimimixto.png', 'Sashimi Mixto', 23.00, 10),
(17, 'Bebidas', 'Café infusionado en frío durante 24 horas.', '/img/img-comida/cafecoldbrew.png', 'Café Cold Brew', 5.00, 30),
(18, 'Ensaladas', 'Ensalada alta en valores nutricionales, lista para que la escojas.', '/img/img-comida/ensaladabosquenegro.png', 'Ensalada Bosque Negro', 13.00, 10),
(19, 'Sushi', 'Frescas lonchas de salmón servidas con wasabi y jengibre.', '/img/img-comida/sashimisalmon.png', 'Sashimi de Salmón', 15.00, 25),
(20, 'Bebidas', 'Té verde matcha de grado ceremonial mezclado con leche vaporizada y un toque de miel. Energía natural sin cafeína.', '/img/img-comida/tematcha.png', 'Té Matcha Latte', 5.00, 30),
(21, 'Pizzas', 'Pizza con salsa de tomate, doble pepperoni y queso mozzarella.', '/img/img-comida/pizzapeperoni.png', 'Pizza Pepperoni', 15.00, 20),
(22, 'Postres', 'Receta tradicional con canela, ralladura de limón y un toque de leche condensada.', '/img/img-comida/arrozconleche.png', 'Arroz con Leche', 5.00, 15),
(23, 'Ensaladas', 'Mezcla de higos frescos caramelizados, burrata cremosa, rúcula, nueces tostadas y reducción balsámica. Un equilibrio perfecto entre dulce y ácido.', '/img/img-comida/ensaladahigo.png', 'Ensalada de Higo y Burrata', 10.00, 50),
(24, 'Postres', 'Tarta de queso cremosa con coulis de frutos del bosque.', '/img/img-comida/frutosrojos.png', 'Cheesecake de Frutos Rojos', 8.00, 20),
(25, 'Pizzas', 'Jamón, piña y queso fundido sobre base de tomate.', '/img/img-comida/pizzahawaina.png', 'Pizza Hawaiana', 15.00, 50),
(26, 'Postres', 'Torta caliente de chocolate blanco con corazón líquido de maracuyá ácida. Acompañado de helado de coco. Vegano y sin gluten.', '/img/img-comida/coulant.png', 'Coulant de Maracuyá y Chocolate Blanco', 8.00, 15),
(27, 'Postres', 'Brownie de chocolate fundente acompañado de una bola de helado de vainilla artesanal.', '/img/img-comida/browniehelado.png', 'Brownie Clásico con Helado', 6.00, 10),
(28, 'Ensaladas', 'Quinoa, aguacate, espinacas y aderezo de limón.', '/img/img-comida/ensaladagriega.png', 'Ensalada Griega', 10.00, 20),
(29, 'Pizzas', 'Mezcla de mozzarella, gorgonzola, parmesano y fontina. Para amantes del queso.', '/img/img-comida/pizzaquesos.png', 'Pizza Cuatro Quesos', 13.00, 20),
(30, 'Ensaladas', 'Coliflor rostizada con especias, kale crujiente, garbanzos crocantes, semillas de granada y tahini de limón. Sin gluten.', '/img/img-comida/ensaladacoliflor.png', 'Ensalada de Coliflor Rostizada', 10.00, 20);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `slider_images`
--

CREATE TABLE `slider_images` (
  `id` int(11) NOT NULL,
  `url` varchar(255) NOT NULL,
  `title` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `slider_images`
--

INSERT INTO `slider_images` (`id`, `url`, `title`) VALUES
(1, '/img/img1.png', 'Imagen 1'),
(2, '/img/img2.png', 'Imagen 2'),
(3, '/img/img3.png', 'Imagen 3');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `food`
--
ALTER TABLE `food`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `slider_images`
--
ALTER TABLE `slider_images`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `food`
--
ALTER TABLE `food`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT de la tabla `slider_images`
--
ALTER TABLE `slider_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
