<?php
/**
 * АМРЕС тема – улазна тачка.
 *
 * @package AMRES
 */

defined( 'ABSPATH' ) || exit;

define( 'AMRES_VERSION', '1.0.0' );
define( 'AMRES_DIR', get_template_directory() );
define( 'AMRES_URI', get_template_directory_uri() );

require AMRES_DIR . '/inc/helpers.php';
require AMRES_DIR . '/inc/icons.php';
require AMRES_DIR . '/inc/setup.php';
require AMRES_DIR . '/inc/post-types.php';
require AMRES_DIR . '/inc/meta-boxes.php';
require AMRES_DIR . '/inc/customizer.php';
require AMRES_DIR . '/inc/nav.php';
require AMRES_DIR . '/inc/template-tags.php';
require AMRES_DIR . '/inc/network-map.php';
require AMRES_DIR . '/inc/queries.php';
require AMRES_DIR . '/inc/rest.php';
require AMRES_DIR . '/inc/contact-form.php';
require AMRES_DIR . '/inc/ics.php';
require AMRES_DIR . '/inc/demo-import.php';
