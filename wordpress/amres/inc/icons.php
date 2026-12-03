<?php
/**
 * SVG icons (Lucide set, same as the original site).
 *
 * @package AMRES
 */

defined( 'ABSPATH' ) || exit;

/**
 * All available icons, keyed by kebab-case name.
 *
 * @return array<string,string>
 */
function amres_icons() {
	static $icons = null;
	if ( null === $icons ) {
		$icons = require AMRES_DIR . '/inc/icons-data.php';
	}
	return $icons;
}

/**
 * Returns inline SVG markup for an icon.
 *
 * @param string $name   Icon name, e.g. "arrow-right".
 * @param string $class  CSS classes.
 * @param float  $stroke Stroke width.
 * @return string
 */
function amres_icon( $name, $class = 'size-4', $stroke = 2 ) {
	$icons = amres_icons();
	if ( empty( $icons[ $name ] ) ) {
		$name = 'network';
	}
	return sprintf(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" class="%s" aria-hidden="true" focusable="false">%s</svg>',
		esc_attr( $stroke ),
		esc_attr( $class ),
		$icons[ $name ] // Static markup bundled with the theme.
	);
}

/**
 * Icon choices for the service editor.
 *
 * @return array<string,string>
 */
function amres_icon_choices() {
	$names = array_keys( amres_icons() );
	return array_combine( $names, $names );
}

/**
 * Social network icons used in the footer.
 *
 * @param string $id    facebook|x|instagram.
 * @param string $class Classes.
 * @return string
 */
function amres_social_icon( $id, $class = 'size-4' ) {
	if ( 'facebook' === $id ) {
		return '<svg viewBox="0 0 24 24" class="' . esc_attr( $class ) . '" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.3H8v3h2.6V21h2.9z"/></svg>';
	}
	if ( 'x' === $id ) {
		return '<svg viewBox="0 0 24 24" class="' . esc_attr( $class ) . '" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.9 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>';
	}
	return '<svg viewBox="0 0 24 24" class="' . esc_attr( $class ) . '" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>';
}
