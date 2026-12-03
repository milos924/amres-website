<?php
/**
 * Custom post types and taxonomies: services, news, events, documents.
 *
 * @package AMRES
 */

defined( 'ABSPATH' ) || exit;

/**
 * Builds a Serbian label set for a post type.
 *
 * @param string $plural   Plural.
 * @param string $singular Singular.
 * @param string $add      "Додај" form.
 * @return array<string,string>
 */
function amres_cpt_labels( $plural, $singular, $add ) {
	return array(
		'name'               => $plural,
		'singular_name'      => $singular,
		'menu_name'          => $plural,
		'add_new'            => $add,
		'add_new_item'       => $add,
		'edit_item'          => 'Уреди: ' . mb_strtolower( $singular ),
		'new_item'           => $add,
		'view_item'          => 'Погледај',
		'view_items'         => 'Погледај све',
		'search_items'       => 'Претражи',
		'not_found'          => 'Ништа није пронађено.',
		'not_found_in_trash' => 'Ништа није пронађено у отпаду.',
		'all_items'          => 'Све: ' . mb_strtolower( $plural ),
		'archives'           => $plural,
		'featured_image'     => 'Истакнута слика',
		'set_featured_image' => 'Постави истакнуту слику',
	);
}

/**
 * Taxonomy labels.
 *
 * @param string $plural   Plural.
 * @param string $singular Singular.
 * @return array<string,string>
 */
function amres_tax_labels( $plural, $singular ) {
	return array(
		'name'          => $plural,
		'singular_name' => $singular,
		'menu_name'     => $plural,
		'all_items'     => 'Све',
		'edit_item'     => 'Уреди',
		'add_new_item'  => 'Додај нову',
		'new_item_name' => 'Назив',
		'search_items'  => 'Претражи',
		'not_found'     => 'Ништа није пронађено.',
	);
}

add_action(
	'init',
	function () {
		register_post_type(
			'amres_service',
			array(
				'labels'        => amres_cpt_labels( 'Услуге', 'Услуга', 'Додај услугу' ),
				'public'        => true,
				'show_in_rest'  => true,
				'menu_icon'     => 'dashicons-networking',
				'menu_position' => 5,
				'has_archive'   => false,
				'rewrite'       => array( 'slug' => 'usluge', 'with_front' => false ),
				'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'custom-fields', 'revisions' ),
			)
		);

		register_post_type(
			'amres_news',
			array(
				'labels'        => amres_cpt_labels( 'Вести', 'Вест', 'Додај вест' ),
				'public'        => true,
				'show_in_rest'  => true,
				'menu_icon'     => 'dashicons-megaphone',
				'menu_position' => 6,
				'has_archive'   => 'vesti',
				'rewrite'       => array( 'slug' => 'vesti', 'with_front' => false ),
				'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'author', 'custom-fields', 'revisions' ),
			)
		);

		register_post_type(
			'amres_event',
			array(
				'labels'        => amres_cpt_labels( 'Догађаји', 'Догађај', 'Додај догађај' ),
				'public'        => true,
				'show_in_rest'  => true,
				'menu_icon'     => 'dashicons-calendar-alt',
				'menu_position' => 7,
				'has_archive'   => 'dogadjaji',
				'rewrite'       => array( 'slug' => 'dogadjaji', 'with_front' => false ),
				'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'revisions' ),
			)
		);

		register_post_type(
			'amres_document',
			array(
				'labels'             => amres_cpt_labels( 'Документи', 'Документ', 'Додај документ' ),
				'public'             => false,
				'publicly_queryable' => false,
				'show_ui'            => true,
				'show_in_nav_menus'  => false,
				'show_in_rest'       => true,
				'menu_icon'          => 'dashicons-media-document',
				'menu_position'      => 8,
				'supports'           => array( 'title', 'page-attributes', 'custom-fields' ),
			)
		);

		register_taxonomy(
			'amres_service_cat',
			'amres_service',
			array(
				'labels'            => amres_tax_labels( 'Категорије услуга', 'Категорија услуге' ),
				'hierarchical'      => true,
				'show_in_rest'      => true,
				'show_admin_column' => true,
				'rewrite'           => array( 'slug' => 'kategorija-usluga', 'with_front' => false ),
			)
		);
		register_taxonomy(
			'amres_audience',
			'amres_service',
			array(
				'labels'            => amres_tax_labels( 'Корисници услуге', 'Корисници услуге' ),
				'hierarchical'      => true,
				'show_in_rest'      => true,
				'show_admin_column' => true,
				'public'            => false,
				'show_ui'           => true,
				'rewrite'           => false,
			)
		);
		register_taxonomy(
			'amres_news_cat',
			'amres_news',
			array(
				'labels'            => amres_tax_labels( 'Категорије вести', 'Категорија вести' ),
				'hierarchical'      => true,
				'show_in_rest'      => true,
				'show_admin_column' => true,
				'rewrite'           => array( 'slug' => 'kategorija-vesti', 'with_front' => false ),
			)
		);
		register_taxonomy(
			'amres_event_type',
			'amres_event',
			array(
				'labels'            => amres_tax_labels( 'Врсте догађаја', 'Врста догађаја' ),
				'hierarchical'      => true,
				'show_in_rest'      => true,
				'show_admin_column' => true,
				'public'            => false,
				'show_ui'           => true,
				'rewrite'           => false,
			)
		);
		register_taxonomy(
			'amres_doc_cat',
			'amres_document',
			array(
				'labels'            => amres_tax_labels( 'Категорије докумената', 'Категорија документа' ),
				'hierarchical'      => true,
				'show_in_rest'      => true,
				'show_admin_column' => true,
				'public'            => false,
				'show_ui'           => true,
				'rewrite'           => false,
			)
		);

		foreach ( amres_meta_schema() as $post_type => $fields ) {
			foreach ( $fields as $key => $field ) {
				register_post_meta(
					$post_type,
					$key,
					array(
						'type'          => 'media' === $field['type'] ? 'integer' : 'string',
						'single'        => true,
						'show_in_rest'  => true,
						'auth_callback' => function () {
							return current_user_can( 'edit_posts' );
						},
					)
				);
			}
		}
		register_post_meta(
			'amres_event',
			'amres_last_day',
			array(
				'type'         => 'string',
				'single'       => true,
				'show_in_rest' => true,
			)
		);
	}
);

/**
 * Category label of a service (first category term).
 *
 * @param int $post_id Service.
 * @return string
 */
function amres_service_category( $post_id ) {
	$terms = get_the_terms( $post_id, 'amres_service_cat' );
	return $terms && ! is_wp_error( $terms ) ? $terms[0]->name : '';
}

/**
 * Audience slugs of a service.
 *
 * @param int $post_id Service.
 * @return string[]
 */
function amres_service_audience( $post_id ) {
	$terms = get_the_terms( $post_id, 'amres_audience' );
	return $terms && ! is_wp_error( $terms ) ? wp_list_pluck( $terms, 'slug' ) : array();
}

/**
 * URL a document row links to: uploaded file, external URL, or the configured fallback.
 *
 * @param int $post_id Document.
 * @return string
 */
function amres_document_url( $post_id ) {
	$file = (int) get_post_meta( $post_id, 'amres_file', true );
	if ( $file && wp_get_attachment_url( $file ) ) {
		return (string) wp_get_attachment_url( $file );
	}
	$url = (string) get_post_meta( $post_id, 'amres_url', true );
	return $url ? $url : amres_url( amres_mod( 'documents_fallback_url' ) );
}
