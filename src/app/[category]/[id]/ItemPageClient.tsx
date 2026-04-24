'use client'

import React, { useEffect, useState } from 'react'
// ❌ REMOVE useParams (now params come from server)
// import { useParams } from 'next/navigation'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'

// Components
import Banner from '../../components/commonComponents/Banner'
import Overview from '../../components/commonComponents/Overview'
import Highlights from '../../components/commonComponents/Highlights'
import Activities from '../../components/commonComponents/Activities'
import Attractions from '../../components/commonComponents/Attractions'
import MarineLife from '../../components/commonComponents/UniversalContent'
import HowToReach from '../../components/commonComponents/HowToReach'
import Gallery from '../../components/commonComponents/Gallery'
import ComingSoon from '../../components/commonComponents/ComingSoon'
import { useLanguage } from '../../components/context/LanguageContext'

// Map dynamic import
const Geography = dynamic(
  () => import('../../components/commonComponents/Geography'),
  { ssr: false }
)

// -------------------- TYPES --------------------
type Props = {
  params: {
    category: string
    id: string
  }
}

type Destination = any

// -------------------- COMPONENT --------------------
export default function ItemPageClient({ params }: Props) {

  const { language } = useLanguage()

  // ✅ params now from server
  const category = params.category
  const urlParamId = params.id

  const [data, setData] = useState<Destination | null>(null)
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState<'info' | 'hotels'>('info')
  const [activeSection, setActiveSection] = useState('overview')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // favorites
  const [favorites, setFavorites] = useState<string[]>([])
  const storageKey = `favs_${category}`
  const isCurrentItemSaved = favorites.includes(urlParamId)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  // -------------------- FETCH DATA --------------------
  useEffect(() => {
    if (!category || !urlParamId) return
    setLoading(true)

    const fetchDestinationData = async () => {
      try {

        const listRes = await fetch(`/api/${category}`)
        const listJson = await listRes.json()
        const itemsList = listJson.success ? listJson.data : listJson

        const matchedItem = itemsList.find(
          (item: any) =>
            item.urlId === urlParamId ||
            item.id === urlParamId
        )

        if (matchedItem?.id) {
          const detailRes = await fetch(
            `/api/${category}/${matchedItem.id}`
          )

          const detailJson = await detailRes.json()
          setData(detailJson)
        } else {
          setData(null)
        }

      } catch (err) {
        setData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchDestinationData()

    const savedFavs = localStorage.getItem(storageKey)
    if (savedFavs) setFavorites(JSON.parse(savedFavs))

  }, [category, urlParamId])

  // -------------------- SCROLL SPY --------------------
  useEffect(() => {

    if (loading || view !== 'info') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    const sections = [
      'overview',
      'highlights',
      'geography',
      'activities',
      'attractions',
      'gallery',
      'reach',
    ]

    sections.forEach((sid) => {
      const el = document.getElementById(sid)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()

  }, [loading, view])

  // -------------------- FAVORITES --------------------
  const toggleCurrentItem = () => {

    let updatedFavs = [...favorites]

    if (isCurrentItemSaved) {
      updatedFavs = updatedFavs.filter(
        favId => favId !== urlParamId
      )
    } else {
      updatedFavs.push(urlParamId)
    }

    setFavorites(updatedFavs)

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedFavs)
    )

    window.dispatchEvent(new Event('favoritesUpdated'))
  }

  // -------------------- LOADER --------------------
  if (loading)
    return (
      <div className="page-loader d-flex align-items-center justify-content-center min-vh-100">
        <Image
          src="/assets/images/logo_icon.png"
          alt="Logo"
          width={100}
          height={100}
        />
      </div>
    )

  if (!data)
    return (
      <div className="text-center py-5">
        Data not found
      </div>
    )

  // -------------------- NAV LINKS --------------------
  const navLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'geography', label: 'Geography' },
    { id: 'activities', label: 'Activities' },
    { id: 'attractions', label: 'Attractions' },
    { id: 'reach', label: 'How to Reach' },
  ]

  // -------------------- UI --------------------
  return (
    <>
      <Banner
        title={data.title}
        subtitle={data.subtitle}
        category={category}
        image={
          data.insideBannerImage ??
          data.bannerImage
        }
        color={data.color}
        view={view}
        setView={setView}
      />

      <div className="container py-5">

        <div id="overview" className='mb-5'>
          <Overview
            content={data.overview}
            color={data.color}
          />
        </div>

        <div id="highlights" className='mb-5'>
          <Highlights
            highlights={data.highlights}
            color={data.color}
          />
        </div>

        <div id="geography">
          <Geography
            content={data.geography}
            coordinates={data.coordinates}
            color={data.color}
          />
        </div>

        <div id="activities">
          <Activities
            activities={data.activities}
            color={data.color}
            category={category}
          />
        </div>

        <div id="attractions">
          <Attractions
            items={data.attractions}
            color={data.color}
            category={category}
          />
        </div>

        <div id="reach">
          <HowToReach
            transport={data.howToReach}
            color={data.color}
          />
        </div>

      </div>
    </>
  )
}