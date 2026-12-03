<?php
/**
 * Small helpers shared by templates.
 *
 * @package AMRES
 */

defined( 'ABSPATH' ) || exit;

/**
 * Customizer value with the theme default as fallback.
 *
 * @param string $key Setting key (without the amres_ prefix).
 * @return string
 */
function amres_mod( $key ) {
	$defaults = amres_customizer_defaults();
	$default  = isset( $defaults[ $key ] ) ? $defaults[ $key ] : '';
	$value    = get_theme_mod( 'amres_' . $key, $default );
	return is_string( $value ) || is_numeric( $value ) ? (string) $value : $default;
}

/**
 * Turns site-relative paths ("/kontakt/") into full URLs; leaves absolute URLs alone.
 *
 * @param string $url URL or path.
 * @return string
 */
function amres_url( $url ) {
	$url = trim( (string) $url );
	if ( '' === $url ) {
		return '';
	}
	if ( 0 === strpos( $url, '/' ) && 0 !== strpos( $url, '//' ) ) {
		return home_url( $url );
	}
	return $url;
}

/**
 * Is the URL outside this site?
 *
 * @param string $url URL.
 * @return bool
 */
function amres_is_external( $url ) {
	$host = wp_parse_url( $url, PHP_URL_HOST );
	return $host && wp_parse_url( home_url(), PHP_URL_HOST ) !== $host;
}

/**
 * target/rel attributes for external links.
 *
 * @param string $url URL.
 * @return string
 */
function amres_link_target( $url ) {
	return amres_is_external( $url ) ? ' target="_blank" rel="noopener noreferrer"' : '';
}

/**
 * Serbian Cyrillic month names.
 *
 * @param bool $short Short form.
 * @return string[]
 */
function amres_months( $short = false ) {
	if ( $short ) {
		return array( 'јан', 'феб', 'мар', 'апр', 'мај', 'јун', 'јул', 'авг', 'сеп', 'окт', 'нов', 'дец' );
	}
	return array( 'јануар', 'фебруар', 'март', 'април', 'мај', 'јун', 'јул', 'август', 'септембар', 'октобар', 'новембар', 'децембар' );
}

/**
 * "15. октобар 2026." from Y-m-d (independent of the WordPress locale).
 *
 * @param string $ymd Date.
 * @return string
 */
function amres_format_date( $ymd ) {
	$parts = array_map( 'intval', explode( '-', substr( (string) $ymd, 0, 10 ) ) );
	if ( count( $parts ) < 3 || ! $parts[1] ) {
		return '';
	}
	$months = amres_months();
	return $parts[2] . '. ' . $months[ $parts[1] - 1 ] . ' ' . $parts[0] . '.';
}

/**
 * Day and short month for event badges.
 *
 * @param string $ymd Date.
 * @return array{day:string,month:string}
 */
function amres_day_month( $ymd ) {
	$parts  = array_map( 'intval', explode( '-', substr( (string) $ymd, 0, 10 ) ) );
	$months = amres_months( true );
	return array(
		'day'   => str_pad( (string) ( isset( $parts[2] ) ? $parts[2] : 1 ), 2, '0', STR_PAD_LEFT ),
		'month' => $months[ max( 0, ( isset( $parts[1] ) ? $parts[1] : 1 ) - 1 ) ],
	);
}

/**
 * Formats numbers with dots as thousands separators (Serbian convention).
 *
 * @param int|float $n Number.
 * @return string
 */
function amres_number( $n ) {
	return number_format( (float) $n, 0, ',', '.' );
}

/**
 * tel: link for a phone number.
 *
 * @param string $phone Phone.
 * @return string
 */
function amres_tel( $phone ) {
	return 'tel:' . preg_replace( '/\s+/', '', $phone );
}

/**
 * Phone numbers from the Customizer (one per line).
 *
 * @return string[]
 */
function amres_phones() {
	return array_values( array_filter( array_map( 'trim', explode( "\n", amres_mod( 'phones' ) ) ) ) );
}

/**
 * Social profiles configured in the Customizer.
 *
 * @return array<int,array{id:string,label:string,href:string}>
 */
function amres_socials() {
	$list = array(
		array( 'id' => 'facebook', 'label' => 'Facebook', 'href' => amres_mod( 'facebook' ) ),
		array( 'id' => 'x', 'label' => 'X / Twitter', 'href' => amres_mod( 'x' ) ),
		array( 'id' => 'instagram', 'label' => 'Instagram', 'href' => amres_mod( 'instagram' ) ),
	);
	return array_values(
		array_filter(
			$list,
			function ( $s ) {
				return '' !== $s['href'];
			}
		)
	);
}

/**
 * Button classes – identical to the original site's button variants.
 *
 * @param string $variant signal|outline-light|navy|outline.
 * @param string $size    xl|default.
 * @param string $extra   Extra classes.
 * @return string
 */
function amres_btn( $variant = 'navy', $size = 'xl', $extra = '' ) {
	$base     = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0';
	$variants = array(
		'signal'        => 'bg-signal text-signal-foreground font-semibold hover:bg-ink-foreground transition-[background-color,transform] active:translate-y-px',
		'outline-light' => 'border border-ink-foreground/30 text-ink-foreground hover:bg-ink-foreground/10 hover:border-ink-foreground/60',
		'navy'          => 'bg-navy text-primary-foreground font-semibold hover:bg-ink active:translate-y-px',
		'outline'       => 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
	);
	$sizes    = array(
		'xl'      => 'h-12 rounded-md px-6 text-[0.95rem]',
		'default' => 'h-9 px-4 py-2',
	);
	return trim( $base . ' ' . $variants[ $variant ] . ' ' . $sizes[ $size ] . ' ' . $extra );
}

/**
 * Joins CSS classes, skipping empty values.
 *
 * @param string ...$classes Classes.
 * @return string
 */
function amres_cx( ...$classes ) {
	return trim( implode( ' ', array_filter( $classes ) ) );
}

/**
 * Lines of a textarea meta field.
 *
 * @param int    $post_id Post.
 * @param string $key     Meta key.
 * @return string[]
 */
function amres_meta_lines( $post_id, $key ) {
	$raw = (string) get_post_meta( $post_id, $key, true );
	return array_values( array_filter( array_map( 'trim', explode( "\n", $raw ) ) ) );
}

/**
 * Current request URL (for "active link" checks).
 *
 * @return string
 */
function amres_current_url() {
	global $wp;
	return trailingslashit( home_url( isset( $wp->request ) ? $wp->request : '' ) );
}

/**
 * Compares two URLs ignoring trailing slashes, query and scheme.
 *
 * @param string $a URL.
 * @param string $b URL.
 * @return bool
 */
function amres_same_url( $a, $b ) {
	$norm = function ( $u ) {
		$u = preg_replace( '#^https?://#', '', strtok( (string) $u, '?#' ) );
		return untrailingslashit( $u );
	};
	return $norm( $a ) === $norm( $b );
}
