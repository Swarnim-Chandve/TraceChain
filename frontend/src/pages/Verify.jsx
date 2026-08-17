import { useState, useEffect, useRef, useId } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import QrScanner from 'qr-scanner'
import VerificationResult from '@components/VerificationResult'
import { verifyProduct } from '@utils/api'
import { ErrorMessage } from '@components/FeedbackMessage'
import { LoadingButton, ResultSkeleton } from '@components/LoadingStates'
import { notifyError, notifySuccess } from '@utils/toast'

export default function Verify() {
  const productIdInputId = useId()
  const qrFileInputId = useId()
  const { productId: urlProductId } = useParams()
  const navigate = useNavigate()
  const [productId, setProductId] = useState(urlProductId || '')
  const [isScanning, setIsScanning] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const videoRef = useRef(null)
  const scannerRef = useRef(null)

  useEffect(() => {
    if (urlProductId) {
      handleVerify(urlProductId)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlProductId])

  useEffect(() => {
    return () => {
      stopScanning()
    }
  }, [])

  const extractProductId = (qrData) => {
    if (!qrData) return null
    // Support URL paths like .../verify/1 or product/1 or raw number 1
    const urlMatch = qrData.match(/\/verify\/(\d+)/i)
    if (urlMatch) return urlMatch[1]
    const prodMatch = qrData.match(/product[/:](\d+)/i)
    if (prodMatch) return prodMatch[1]
    const idMatch = qrData.match(/\b(\d+)\b/)
    return idMatch ? idMatch[1] : qrData.trim()
  }

  const startScanning = async () => {
    try {
      setError(null)
      setIsScanning(true)

      if (!videoRef.current) {
        throw new Error('Video element not ready')
      }

      if (scannerRef.current) {
        scannerRef.current.destroy()
      }

      const scanner = new QrScanner(
        videoRef.current,
        (scanResult) => {
          const scannedData = typeof scanResult === 'object' ? scanResult.data : scanResult
          const scannedId = extractProductId(scannedData)
          if (scannedId) {
            stopScanning()
            notifySuccess(`QR Scanned: Product #${scannedId}`)
            setProductId(scannedId)
            handleVerify(scannedId)
          }
        },
        {
          returnDetailedScanResult: true,
          highlightScanRegion: true,
          highlightCodeOutline: true,
          preferredCamera: 'environment'
        }
      )

      scannerRef.current = scanner
      await scanner.start()
    } catch (err) {
      console.error('Scanner error:', err)
      setError(err?.message?.includes('Permission') ? 'Camera permission was denied. Please allow camera access in your browser settings.' : 'Camera is not available on this device. You can upload a QR image below.')
      setIsScanning(false)
      notifyError(err)
    }
  }

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.stop()
      scannerRef.current.destroy()
      scannerRef.current = null
    }
    setIsScanning(false)
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setError(null)
      setIsLoading(true)
      const scanResult = await QrScanner.scanImage(file, { returnDetailedScanResult: true })
      const scannedData = typeof scanResult === 'object' ? scanResult.data : scanResult
      const scannedId = extractProductId(scannedData)

      if (scannedId) {
        notifySuccess(`QR Code Read: Product #${scannedId}`)
        setProductId(scannedId)
        await handleVerify(scannedId)
      } else {
        throw new Error('Could not detect a valid product ID in the uploaded QR code')
      }
    } catch (err) {
      console.error('File QR scan error:', err)
      setError('Could not read QR code from image. Please ensure the QR code is clearly visible or enter the Product ID manually.')
      notifyError(err)
    } finally {
      setIsLoading(false)
      e.target.value = ''
    }
  }

  const handleVerify = async (id) => {
    const verifyId = id || productId
    if (!verifyId) {
      setError('Please enter a product ID')
      return
    }

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const data = await verifyProduct(verifyId)
      setResult(data)
    } catch (err) {
      console.error('Verification error:', err)
      setError(err)
      notifyError(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    stopScanning()
    setProductId('')
    setResult(null)
    setError(null)
    navigate('/verify')
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/10 border border-signal/30 text-signal text-xs font-mono mb-4">
            Public Zero-Trust Query
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-3 text-white">
            Asset Verification Console
          </h1>
          <p className="text-fog max-w-lg mx-auto text-base">
            Query the Avalanche ledger directly to audit provenance, custody records, and digital integrity.
          </p>
        </div>

        {!result && (
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Manual Input */}
            <div className="card shadow-glass flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold font-sans mb-2 text-white">Direct ID Query</h3>
                <p className="text-fog text-xs mb-4">Lookup via registered numeric token ID</p>
                <div className="space-y-4">
                  <label htmlFor={productIdInputId} className="label">Product / Token ID</label>
                  <input
                    id={productIdInputId}
                    type="text"
                    placeholder="e.g. 1"
                    value={productId}
                    onChange={(e) => setProductId(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
                    className="input-field font-mono"
                    disabled={isLoading}
                    inputMode="numeric"
                    enterKeyHint="search"
                  />
                </div>
              </div>
              <div className="mt-6">
                <LoadingButton
                  onClick={() => handleVerify()}
                  loading={isLoading}
                  loadingLabel="Querying Ledger..."
                  disabled={!productId}
                  type="button"
                  className="btn-primary w-full uppercase tracking-wider text-sm font-semibold"
                >
                  Verify Authenticity
                </LoadingButton>
              </div>
            </div>

            {/* QR Scanner & Upload */}
            <div className="card shadow-glass flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold font-sans mb-2 text-white">Optical QR Scanner</h3>
                <p className="text-fog text-xs mb-4">Scan live with webcam or upload a downloaded QR code image</p>

                {/* Video element - always in DOM with controlled height/visibility */}
                <div className={`space-y-3 ${isScanning ? 'block mb-4' : 'hidden'}`}>
                  <div className="relative rounded-lg overflow-hidden border border-signal/30 bg-black aspect-video flex items-center justify-center">
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      playsInline
                      muted
                    />
                    <div className="absolute inset-0 border-2 border-signal/40 pointer-events-none rounded-lg" />
                  </div>
                  <button
                    onClick={stopScanning}
                    type="button"
                    className="btn-secondary w-full text-sm"
                  >
                    Close Camera
                  </button>
                </div>
              </div>

              {!isScanning && (
                <div className="space-y-3 mt-4">
                  <button
                    onClick={startScanning}
                    type="button"
                    className="btn-outline w-full flex items-center justify-center gap-2"
                  >
                    <span>📷</span>
                    <span>Start Webcam Scanner</span>
                  </button>

                  <div className="relative">
                    <input
                      id={qrFileInputId}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor={qrFileInputId}
                      className="btn-secondary w-full flex items-center justify-center gap-2 cursor-pointer text-center block text-sm"
                    >
                      <span>🖼️</span>
                      <span>Upload QR Code Image</span>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8">
            <ErrorMessage error={error} />
          </div>
        )}

        {/* Loading State */}
        {isLoading && <ResultSkeleton />}

        {/* Verification Result */}
        {result && (
          <div>
            <VerificationResult result={result} />
            <div className="text-center mt-8">
              <button onClick={handleReset} type="button" className="btn-outline">
                Verify Another Product
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
