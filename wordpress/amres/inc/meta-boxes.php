<?php
/**
 * Editable fields for services, events, documents and pages (classic meta boxes,
 * shown under the block editor; all fields are also exposed in the REST API).
 *
 * @package AMRES
 */

defined( 'ABSPATH' ) || exit;

/**
 * Field definitions per post type.
 *
 * @return array<string,array<string,array<string,mixed>>>
 */
function amres_meta_schema() {
	return array(
		'amres_service'  => array(
			'amres_icon'           => array(
				'label'   => 'Иконица',
				'type'    => 'select',
				'options' => 'icons',
			),
			'amres_features'       => array(
				'label' => 'Могућности (једна по реду)',
				'type'  => 'textarea',
			),
			'amres_eligibility'    => array(
				'label' => 'Ко може да користи',
				'type'  => 'textarea',
			),
			'amres_steps'          => array(
				'label' => 'Како активирати услугу – кораци (један по реду)',
				'type'  => 'textarea',
			),
			'amres_external_label' => array(
				'label' => 'Текст дугмета за спољни портал',
				'type'  => 'text',
			),
			'amres_external_url'   => array(
				'label' => 'Адреса спољног портала',
				'type'  => 'url',
			),
			'amres_featured'       => array(
				'label' => 'Прикажи на почетној страни (редослед: „Редослед” у Атрибутима)',
				'type'  => 'checkbox',
			),
			'amres_card_title'     => array(
				'label' => 'Краћи наслов на почетној страни (опционо)',
				'type'  => 'text',
			),
			'amres_card_link'      => array(
				'label' => 'Картица на почетној води на (опционо, нпр. /infrastruktura/)',
				'type'  => 'text',
			),
		),
		'amres_event'    => array(
			'amres_start'    => array(
				'label' => 'Датум почетка',
				'type'  => 'date',
			),
			'amres_end'      => array(
				'label' => 'Датум завршетка (опционо)',
				'type'  => 'date',
			),
			'amres_time'     => array(
				'label' => 'Време (нпр. 09:30 – 17:00)',
				'type'  => 'text',
			),
			'amres_location' => array(
				'label' => 'Место одржавања',
				'type'  => 'text',
			),
		),
		'amres_document' => array(
			'amres_file' => array(
				'label' => 'Фајл из библиотеке медија',
				'type'  => 'media',
			),
			'amres_url'  => array(
				'label' => 'или спољна адреса документа',
				'type'  => 'url',
			),
			'amres_year' => array(
				'label' => 'Година',
				'type'  => 'text',
			),
		),
		'page'           => array(
			'amres_eyebrow'  => array(
				'label' => 'Надзнака изнад наслова',
				'type'  => 'text',
			),
			'amres_intro'    => array(
				'label' => 'Уводни текст испод наслова',
				'type'  => 'textarea',
			),
			'amres_sidebar'  => array(
				'label'   => 'Бочни мени',
				'type'    => 'select',
				'options' => array(
					''            => 'Без бочног менија',
					'amres'       => 'АМРЕС',
					'institucije' => 'Институције',
					'krajnji'     => 'Крајњи корисници',
				),
			),
			'amres_audience' => array(
				'label'   => 'Шаблон „Каталог услуга”: корисници',
				'type'    => 'select',
				'options' => array(
					'institucije' => 'Институције',
					'krajnji'     => 'Крајњи корисници',
				),
			),
			'amres_steps'    => array(
				'label' => 'Шаблон „Каталог услуга”: кораци „Како до услуге” (Наслов | Текст, један по реду)',
				'type'  => 'textarea',
			),
		),
	);
}

add_action(
	'add_meta_boxes',
	function () {
		$titles = array(
			'amres_service'  => 'Детаљи услуге',
			'amres_event'    => 'Детаљи догађаја',
			'amres_document' => 'Фајл документа',
			'page'           => 'АМРЕС: заглавље странице',
		);
		foreach ( amres_meta_schema() as $post_type => $fields ) {
			add_meta_box(
				'amres_meta_' . $post_type,
				$titles[ $post_type ],
				'amres_render_meta_box',
				$post_type,
				'normal',
				'high',
				array( 'fields' => $fields )
			);
		}
	}
);

/**
 * Renders a meta box.
 *
 * @param WP_Post $post Post.
 * @param array   $box  Box args.
 */
function amres_render_meta_box( $post, $box ) {
	wp_nonce_field( 'amres_meta', 'amres_meta_nonce' );
	echo '<div class="amres-fields" style="display:grid;gap:14px;">';
	foreach ( $box['args']['fields'] as $key => $field ) {
		$value = get_post_meta( $post->ID, $key, true );
		$id    = 'amres-' . $key;
		echo '<p style="margin:0;"><label for="' . esc_attr( $id ) . '" style="display:block;font-weight:600;margin-bottom:4px;">' . esc_html( $field['label'] ) . '</label>';
		switch ( $field['type'] ) {
			case 'textarea':
				echo '<textarea id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '" rows="4" class="widefat">' . esc_textarea( (string) $value ) . '</textarea>';
				break;
			case 'select':
				$options = 'icons' === $field['options'] ? amres_icon_choices() : $field['options'];
				echo '<select id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '">';
				foreach ( $options as $opt => $label ) {
					echo '<option value="' . esc_attr( $opt ) . '"' . selected( (string) $value, (string) $opt, false ) . '>' . esc_html( $label ) . '</option>';
				}
				echo '</select>';
				if ( 'icons' === $field['options'] && $value ) {
					echo ' <span style="vertical-align:middle;display:inline-block;width:22px;height:22px;">' . amres_icon( (string) $value, '', 1.6 ) . '</span>'; // phpcs:ignore WordPress.Security.EscapeOutput
				}
				break;
			case 'checkbox':
				echo '<label><input type="checkbox" id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '" value="1"' . checked( (string) $value, '1', false ) . '> Да</label>';
				break;
			case 'media':
				$url = $value ? wp_get_attachment_url( (int) $value ) : '';
				echo '<input type="hidden" id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '" value="' . esc_attr( (string) $value ) . '">';
				echo '<span class="amres-media-name" style="margin-right:8px;">' . ( $url ? esc_html( basename( $url ) ) : 'Није изабран фајл' ) . '</span>';
				echo '<button type="button" class="button amres-media-pick" data-target="' . esc_attr( $id ) . '">Изабери фајл</button> ';
				echo '<button type="button" class="button-link amres-media-clear" data-target="' . esc_attr( $id ) . '">Уклони</button>';
				break;
			default:
				$type = 'date' === $field['type'] ? 'date' : ( 'url' === $field['type'] ? 'url' : 'text' );
				echo '<input type="' . esc_attr( $type ) . '" id="' . esc_attr( $id ) . '" name="' . esc_attr( $key ) . '" value="' . esc_attr( (string) $value ) . '" class="widefat">';
		}
		echo '</p>';
	}
	echo '</div>';
}

add_action(
	'save_post',
	function ( $post_id, $post ) {
		if ( ! isset( $_POST['amres_meta_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['amres_meta_nonce'] ), 'amres_meta' ) ) {
			return;
		}
		if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}
		$schema = amres_meta_schema();
		if ( empty( $schema[ $post->post_type ] ) ) {
			return;
		}
		foreach ( $schema[ $post->post_type ] as $key => $field ) {
			$raw = isset( $_POST[ $key ] ) ? wp_unslash( $_POST[ $key ] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
			switch ( $field['type'] ) {
				case 'textarea':
					$clean = sanitize_textarea_field( $raw );
					break;
				case 'url':
					$clean = esc_url_raw( $raw );
					break;
				case 'checkbox':
					$clean = $raw ? '1' : '';
					break;
				case 'media':
					$clean = (string) absint( $raw );
					break;
				default:
					$clean = sanitize_text_field( $raw );
			}
			if ( '' === $clean || '0' === $clean && 'media' === $field['type'] ) {
				delete_post_meta( $post_id, $key );
			} else {
				update_post_meta( $post_id, $key, $clean );
			}
		}
	},
	10,
	2
);

// Keep a single sortable "last day" for events (end date or start date).
add_action(
	'updated_post_meta',
	'amres_sync_event_last_day',
	10,
	3
);
add_action( 'added_post_meta', 'amres_sync_event_last_day', 10, 3 );
add_action( 'deleted_post_meta', 'amres_sync_event_last_day', 10, 3 );

/**
 * Recomputes amres_last_day when the start or end date changes.
 *
 * @param int    $meta_id Meta ID.
 * @param int    $post_id Post.
 * @param string $key     Meta key.
 */
function amres_sync_event_last_day( $meta_id, $post_id, $key ) {
	if ( ! in_array( $key, array( 'amres_start', 'amres_end' ), true ) || 'amres_event' !== get_post_type( $post_id ) ) {
		return;
	}
	$end   = (string) get_post_meta( $post_id, 'amres_end', true );
	$start = (string) get_post_meta( $post_id, 'amres_start', true );
	update_post_meta( $post_id, 'amres_last_day', $end ? $end : $start );
}

// Media picker for document files.
add_action(
	'admin_enqueue_scripts',
	function ( $hook ) {
		if ( ! in_array( $hook, array( 'post.php', 'post-new.php' ), true ) || 'amres_document' !== get_current_screen()->post_type ) {
			return;
		}
		wp_enqueue_media();
		wp_add_inline_script(
			'media-editor',
			"jQuery(function($){\$(document).on('click','.amres-media-pick',function(e){e.preventDefault();var t=\$(this).data('target'),f=wp.media({title:'Изаберите документ',multiple:false});f.on('select',function(){var a=f.state().get('selection').first().toJSON();\$('#'+t).val(a.id);\$('#'+t).siblings('.amres-media-name').text(a.filename);});f.open();});\$(document).on('click','.amres-media-clear',function(e){e.preventDefault();var t=\$(this).data('target');\$('#'+t).val('');\$('#'+t).siblings('.amres-media-name').text('Није изабран фајл');});});"
		);
	}
);
