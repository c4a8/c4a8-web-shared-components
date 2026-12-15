<template>
  <li :class="headerItemClasses(item)" v-for="(item, index) in navigation" :key="index">
    <!--
      Without crawlableMenus (the default) the header renders as it always did: a menu with a
      submenu is a link to javascript:void(0), and its lists are rendered after the first
      interaction (renderMegaMenu). With crawlableMenus the menu is a button that opens its
      submenu, and the lists are in the server HTML, hidden until opened, so crawlers that do
      not run JavaScript find every page of the menu. Only their images still wait for the
      first interaction.
    -->
    <component
      :is="isMenuButton(item) ? 'button' : 'a'"
      :class="headerLinkClasses(item, index)"
      :type="isMenuButton(item) ? 'button' : null"
      :href="isMenuButton(item) ? null : getHref(item)"
      :target="isMenuButton(item) ? null : getTarget(item)"
      :aria-expanded="isMenuButton(item) ? String(isMenuOpen(item, index)) : null"
      :aria-controls="isMenuButton(item) ? getMenuControls(item, index) : null"
      v-on:click="handleClick(item, index)"
      v-if="item?.languages"
      ref="link"
    >
      <component
        :is="crawlableMenus ? 'span' : 'div'"
        class="header__link-content"
        v-on:mouseover="handleMouseOver(item, index, $event)"
      >
        <span class="header__link-text">{{ item.languages[lowerLang]?.title }}</span>
        <span class="header__link-text-spacer" :aria-hidden="crawlableMenus ? 'true' : null">{{
          item.languages[lowerLang]?.title
        }}</span>
        <icon class="header__link-icon" icon="expand" size="small" v-if="item.children" />
      </component>
    </component>

    <template v-for="(list, listIndex) in item.children">
      <template v-if="renderMegaMenu || crawlableMenus">
        <link-list
          :key="listIndex"
          :id="getMenuId(item, index, listIndex)"
          :list="list"
          :lang="lowerLang"
          :hidden="isLinkListHidden(item, index)"
          classes="header__link-list"
          :no-animation="true"
          v-if="list && item.children && !list.products"
        />
        <div
          :id="getMenuId(item, index, listIndex)"
          :class="headerProductListClasses(item, index)"
          ref="product-list"
          v-else
          :key="`product-list-${listIndex}`"
        >
          <a
            :href="subChild?.languages[lowerLang]?.url"
            :target="subChild.target"
            class="header__product-list-item custom"
            v-for="(subChild, subChildIndex) in list.children"
            :key="subChildIndex"
          >
            <v-img
              :img="subChild.img"
              class="header__product-list-image"
              :cloudinary="true"
              :alt="subChild.languages[lowerLang]?.alt || subChild.languages[lowerLang]?.title"
              v-if="renderMegaMenu"
            />
            <div class="header__product-list-data">
              <div :class="['header__product-list-title', !item.isMobile ? 'font-size-8 bold' : '']">
                {{ subChild?.languages[lowerLang]?.title }}
                <span v-if="subChild.isOpenSource" class="header__product-list-opensource">{{ openSourceText }}</span>
              </div>
              <div class="header__product-list-subtitle">{{ subChild?.languages[lowerLang]?.subtitle }}</div>
            </div>
          </a>
        </div>
      </template>
    </template>

    <a
      :href="item.languages[lowerLang]?.emergency.href"
      :class="navHighlightClasses(item, index)"
      v-if="item.languages && item.languages[lowerLang]?.emergency"
    >
      <icon :icon="item.languages[lowerLang]?.emergency.icon" size="medium" />
      {{ item.languages[lowerLang]?.emergency.text }}
    </a>
  </li>
</template>
<script>
import State from '../utils/state.js';

export default {
  tagName: 'v-header-item',
  computed: {
    navigation() {
      if (this.lowerLang && this.activeNavigation) return this.activeNavigation;
    },
  },
  methods: {
    headerItemClasses(item) {
      return [
        'header__item',
        item.languages && item.languages[this.lowerLang]?.active ? State.ACTIVE : '',
        item.isMobile ? 'is--mobile' : '',
        item.skin,
      ];
    },
    headerLinkClasses(item, index) {
      return this.getListClasses(item, index, ['header__link custom']);
    },
    getListClasses(item, index, classes) {
      const isLinkListHidden = this.isLinkListHidden(item, index);

      return [...classes, isLinkListHidden ? '' : State.EXPANDED];
    },
    isLinkListHidden(item, index) {
      const id = this.getId(item, index);

      return !this.linkLists[id] ? true : false;
    },
    isMenuButton(item) {
      return this.crawlableMenus && !!item.children;
    },
    isMenuOpen(item, index) {
      // Open as a list in the mobile menu, or as the flyout on a large screen.
      return !this.isLinkListHidden(item, index) || this.openFlyout === index;
    },
    getMenuId(item, index, listIndex) {
      if (!this.crawlableMenus) return null;

      return `header-menu-${this.getIdToken(item, index)}-${listIndex}`;
    },
    getMenuControls(item, index) {
      // The lists in the menu, then the flyout, which a large screen shows instead.
      const lists = item.children.map((_, listIndex) => this.getMenuId(item, index, listIndex));

      return [...lists, this.getFlyoutId(item, index)].join(' ');
    },
    navHighlightClasses(item, index) {
      const isHidden = this.isLinkListHidden(item, index);

      return ['header__nav-highlight custom', isHidden ? 'is-hidden' : ''];
    },
    headerProductListClasses(item, index) {
      return this.getListClasses(item, index, ['header__product-list', this.inTransition ? State.IN_TRANSITION : '']);
    },
  },
  props: {
    lowerLang: String,
    activeNavigation: Object,
    handleMouseOver: Function,
    handleClick: Function,
    getHref: Function,
    getTarget: Function,
    linkLists: Object,
    getId: Function,
    getIdToken: Function,
    getFlyoutId: Function,
    openFlyout: {
      type: Number,
      default: null,
    },
    inTransition: Boolean,
    renderMegaMenu: Boolean,
    crawlableMenus: Boolean,
    openSourceText: String,
  },
};
</script>
