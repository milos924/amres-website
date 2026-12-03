<?php
/**
 * Theme supports, menus, assets and head tags.
 *
 * @package AMRES
 */

defined( 'ABSPATH' ) || exit;

/**
 * Menu locations used by the theme.
 *
 * @return array<string,string>
 */
function amres_menu_locations() {
	return array(
		'primary'             => 'Главни мени (мега-мени)',
		'footer-1'            => 'Подножје – прва колона',
		'footer-2'            => 'Подножје – друга колона',
		'legal'               => 'Подножје – правне странице',
		'sidebar-amres'       => 'Бочни мени – АМРЕС',
		'sidebar-institucije' => 'Бочни мени – Институције',
		'sidebar-krajnji'     => 'Бочни мени – Крајњи корисници',
	);
}

add_action(
	'after_setup_theme',
	function () {
		load_theme_textdomain( 'amres', AMRES_DIR . '/languages' );
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'align-wide' );
		add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
		add_theme_support(
			'custom-logo',
			array(
				'height'      => 80,
				'width'       => 320,
				'flex-height' => true,
				'flex-width'  => true,
			)
		);
		add_theme_support( 'customize-selective-refresh-widgets' );
		add_image_size( 'amres-card', 1280, 832, true );
		register_nav_menus( amres_menu_locations() );
	}
);

add_action(
	'wp_enqueue_scripts',
	function () {
		$css = AMRES_DIR . '/assets/css/main.css';
		$js  = AMRES_DIR . '/assets/js/main.js';
		wp_enqueue_style( 'amres-main', AMRES_URI . '/assets/css/main.css', array(), file_exists( $css ) ? (string) filemtime( $css ) : AMRES_VERSION );
		wp_enqueue_script( 'amres-main', AMRES_URI . '/assets/js/main.js', array(), file_exists( $js ) ? (string) filemtime( $js ) : AMRES_VERSION, true );
		wp_script_add_data( 'amres-main', 'strategy', 'defer' );
		wp_localize_script(
			'amres-main',
			'AMRES',
			array(
				'searchIndex' => esc_url_raw( rest_url( 'amres/v1/search-index' ) ),
				'searchUrl'   => esc_url_raw( home_url( '/' ) ),
				'englishUrl'  => esc_url_raw( amres_mod( 'english_url' ) ),
			)
		);
	}
);

// Preload the two bundled font files used above the fold.
add_action(
	'wp_head',
	function () {
		foreach ( array( 'inter-cyrillic-wght-normal.woff2', 'inter-latin-wght-normal.woff2' ) as $font ) {
			printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( AMRES_URI . '/assets/fonts/' . $font ) );
		}
		echo '<meta name="theme-color" content="#0A192F">' . "\n";
		if ( ! has_site_icon() ) {
			printf( '<link rel="icon" type="image/svg+xml" href="%s">' . "\n", esc_url( AMRES_URI . '/assets/images/favicon.svg' ) );
		}
	},
	1
);

// Basic description / Open Graph tags unless an SEO plugin already prints them.
add_action(
	'wp_head',
	function () {
		if ( defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || class_exists( 'The_SEO_Framework\\Core' ) ) {
			return;
		}
		$title = wp_get_document_title();
		$desc  = amres_mod( 'site_description' );
		$type  = 'website';
		$image = '';
		if ( is_singular() && ! is_front_page() ) {
			$post = get_queried_object();
			$meta = (string) get_post_meta( $post->ID, 'amres_intro', true );
			$desc = $meta ? $meta : ( has_excerpt( $post ) ? get_the_excerpt( $post ) : wp_trim_words( wp_strip_all_tags( (string) $post->post_content ), 28, '…' ) );
			$type = 'amres_news' === $post->post_type || 'post' === $post->post_type ? 'article' : 'website';
			if ( has_post_thumbnail( $post ) ) {
				$image = (string) get_the_post_thumbnail_url( $post, 'large' );
			}
		}
		$desc = trim( wp_strip_all_tags( $desc ) );
		if ( $desc ) {
			printf( '<meta name="description" content="%s">' . "\n", esc_attr( $desc ) );
			printf( '<meta property="og:description" content="%s">' . "\n", esc_attr( $desc ) );
		}
		printf( '<meta property="og:title" content="%s">' . "\n", esc_attr( $title ) );
		printf( '<meta property="og:type" content="%s">' . "\n", esc_attr( $type ) );
		printf( '<meta property="og:site_name" content="%s">' . "\n", esc_attr( amres_mod( 'logo_text' ) ) );
		echo '<meta property="og:locale" content="sr_RS">' . "\n";
		echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
		if ( $image ) {
			printf( '<meta property="og:image" content="%s">' . "\n", esc_url( $image ) );
			printf( '<meta name="twitter:image" content="%s">' . "\n", esc_url( $image ) );
		}
	},
	5
);

// Serbian Cyrillic page language regardless of the admin language.
add_filter(
	'language_attributes',
	function ( $output ) {
		return preg_replace( '/lang="[^"]*"/', 'lang="sr-Cyrl"', $output );
	}
);

add_filter(
	'document_title_separator',
	function () {
		return '|';
	}
);

add_filter(
	'excerpt_length',
	function () {
		return 28;
	}
);

add_filter(
	'excerpt_more',
	function () {
		return '…';
	}
);

/**
 * Inline SVG logo mark fallback used when no custom logo is uploaded.
 *
 * @param string $class Classes.
 * @return string
 */
function amres_logo_mark( $class = 'size-9 text-navy' ) {
	return '<svg viewBox="0 0 32 32" aria-hidden="true" class="' . esc_attr( $class ) . '"><path d="M6 26 L16 6 L26 26 M10.6 17.2 H21.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="6" r="3.2" class="fill-signal"/><circle cx="6" cy="26" r="2.6" fill="currentColor"/><circle cx="26" cy="26" r="2.6" fill="currentColor"/><circle cx="10.6" cy="17.2" r="1.9" fill="currentColor"/><circle cx="21.4" cy="17.2" r="1.9" fill="currentColor"/></svg>';
}

/**
 * Prints the site logo (uploaded logo, or the built-in АМРЕС mark with text).
 *
 * @param string $tone dark|light.
 */
function amres_logo( $tone = 'dark' ) {
	$logo_id = (int) get_theme_mod( 'custom_logo' );
	$light   = (int) get_theme_mod( 'amres_logo_light' );
	if ( 'light' === $tone && $light ) {
		echo wp_get_attachment_image( $light, 'medium', false, array( 'class' => 'h-12 w-auto', 'alt' => esc_attr( amres_mod( 'logo_text' ) ) ) );
		return;
	}
	if ( $logo_id && 'dark' === $tone ) {
		echo wp_get_attachment_image( $logo_id, 'medium', false, array( 'class' => 'h-12 w-auto', 'alt' => esc_attr( amres_mod( 'logo_text' ) ) ) );
		return;
	}
	// Official AMRES logo bundled with the theme.
	$wrap = 'dark' === $tone ? 'flex items-center' : 'flex items-center rounded-sm bg-background px-3 py-2';
	printf(
		'<span class="%s"><img src="%s" alt="%s" width="300" height="77" class="h-11 w-auto"></span>',
		esc_attr( $wrap ),
		esc_url( AMRES_URI . '/assets/images/amres-logo.png' ),
		esc_attr( amres_mod( 'logo_text' ) )
	);
}
